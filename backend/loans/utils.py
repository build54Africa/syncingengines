# loans/utils.py
import io
import csv
import statistics
from PyPDF2 import PdfReader
import pandas as pd

def parse_csv_statement(file_path_or_filelike):
    """
    Accepts a file path or file-like, returns list of transactions (dicts).
    Expect columns like: Date, Type, Amount, Balance, Description
    """
    df = pd.read_csv(file_path_or_filelike)
    df_columns = [c.lower() for c in df.columns]
    # Normalize
    # Try to find 'amount' column
    amount_col = None
    for c in df.columns:
        if "amount" in c.lower() or "value" in c.lower():
            amount_col = c
            break
    if amount_col is None:
        # fallback to first numeric column
        numeric_cols = df.select_dtypes(include="number").columns
        amount_col = numeric_cols[0] if len(numeric_cols) else None

    txs = []
    for _, row in df.iterrows():
        amt = float(row[amount_col]) if amount_col and pd.notna(row[amount_col]) else 0.0
        txs.append({
            "date": str(row[df.columns[0]]) if len(df.columns) > 0 else "",
            "amount": amt,
            "description": str(row[df.columns[-1]]) if len(df.columns) > 1 else "",
        })
    return txs

def parse_pdf_statement(file_path_or_filelike):
    """
    Very simple PDF text extractor. Best-effort: extract numbers that look like transactions.
    For production: use OCR or a dedicated M-Pesa statement parser.
    """
    reader = PdfReader(file_path_or_filelike)
    text = []
    for page in reader.pages:
        text.append(page.extract_text() or "")
    full = "\n".join(text)
    # Simple CSV-like scanning: find numbers on lines
    txs = []
    for line in full.splitlines():
        parts = line.strip().split()
        # find tokens that look like float
        for token in parts:
            token_clean = token.replace(",", "").replace("Ksh", "").replace("KES", "")
            try:
                amt = float(token_clean)
                txs.append({"raw_line": line, "amount": amt})
                break
            except:
                continue
    return txs

def compute_trust_score(transactions):
    """
    Minimal scoring:
    - Frequent deposits -> higher score
    - Large positive avg monthly inflow -> higher score
    - Low spending volatility -> higher score
    Output: int 0-100 and breakdown dict
    """
    amounts = [abs(t.get("amount", 0)) for t in transactions if t.get("amount") is not None]
    if not amounts:
        return 10, {"reason": "no_transactions"}

    avg = sum(amounts) / len(amounts)
    std = statistics.pstdev(amounts) if len(amounts) >= 2 else 0
    deposits = [a for a in amounts if a > 0]
    deposit_freq = len(deposits)
    # naive heuristics:
    score = 30
    if avg > 5000:
        score += 30
    elif avg > 2000:
        score += 15
    if deposit_freq > 10:
        score += 25
    if std < avg * 0.8:
        score += 10

    score = max(0, min(100, int(score)))

    if score >= 70:
        status = "high"
        status_text = "High Credibility"
    elif score >= 40:
        status = "medium"
        status_text = "Medium Risk"
    else:
        status = "low"
        status_text = "Low Credibility"

    breakdown = {
        "avg_tx": avg,
        "tx_count": len(amounts),
        "std_dev": std,
        "deposit_freq": deposit_freq,
        "status_text": status_text
    }
    return score, breakdown

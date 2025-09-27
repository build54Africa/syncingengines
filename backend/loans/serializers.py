# loans/serializers.py
from rest_framework import serializers
from .models import LoanAssessment
import requests

# OpenRouter API Key for Mpesa statement analysis
OPENROUTER_API_KEY = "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"

def analyse_mpesa_statement(statement_data):
    """
    Sends the updated Mpesa statement to OpenRouter API and returns the analysis report.
    """
    url = "https://openrouter.ai/api/analyse-mpesa"  # Example endpoint, replace with actual if different
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "statement": statement_data
    }
    try:
        response = requests.post(url, json=payload, headers=headers)
        response.raise_for_status()
        return response.json()  # Assuming the API returns a JSON report
    except requests.RequestException as e:
        return {"error": str(e)}

class LoanAssessmentSerializer(serializers.ModelSerializer):
    mpesa_report = serializers.SerializerMethodField()

    def get_mpesa_report(self, obj):
        if obj.uploaded_statement:
            try:
                # If file is already open, reset pointer; else, open and read
                if hasattr(obj.uploaded_statement, 'seek'):
                    obj.uploaded_statement.seek(0)
                    content = obj.uploaded_statement.read()
                else:
                    obj.uploaded_statement.open('rb')
                    content = obj.uploaded_statement.read()
                    obj.uploaded_statement.close()
                # Decode if bytes
                if isinstance(content, bytes):
                    statement_content = content.decode("utf-8")
                else:
                    statement_content = content
            except Exception:
                statement_content = None
            if statement_content:
                return analyse_mpesa_statement(statement_content)
        return None

    class Meta:
        model = LoanAssessment
        fields = ["id", "user", "uploaded_statement", "trust_score", "status", "breakdown", "created_at", "mpesa_report"]
        read_only_fields = ["trust_score", "status", "breakdown", "created_at"]

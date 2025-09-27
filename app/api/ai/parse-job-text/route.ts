import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text, locale = "en", defaultCurrency = "KES" } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 })
    }

    // Mock AI parsing - in real app this would use LLM
    const mockParsedJob = parseJobTextWithRegex(text, defaultCurrency)

    return NextResponse.json({
      ...mockParsedJob,
      confidence: 0.85,
      reasons: ["Amount detected", "Job type inferred", "Date extracted"],
    })
  } catch (error) {
    console.error("Parse error:", error)
    return NextResponse.json({ error: "Failed to parse job text" }, { status: 500 })
  }
}

function parseJobTextWithRegex(text: string, defaultCurrency: string) {
  const lowerText = text.toLowerCase()

  // Extract amount
  const amountMatch =
    text.match(/(?:kes|ksh|\$|€|£)\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i) ||
    text.match(/(\d+(?:,\d{3})*(?:\.\d{2})?)\s*(?:kes|ksh|\$|€|£)/i)
  const amount = amountMatch ? Number.parseFloat(amountMatch[1].replace(/,/g, "")) : null

  // Extract currency
  const currencyMatch = text.match(/(kes|ksh|usd|eur|gbp)/i)
  const currency = currencyMatch ? currencyMatch[1].toUpperCase() : defaultCurrency

  // Determine job type
  let jobType = "Other"
  if (
    lowerText.includes("transport") ||
    lowerText.includes("ride") ||
    lowerText.includes("pickup") ||
    lowerText.includes("drop")
  ) {
    jobType = "Transport"
  } else if (lowerText.includes("delivery") || lowerText.includes("deliver")) {
    jobType = "Delivery"
  } else if (lowerText.includes("clean") || lowerText.includes("cleaning")) {
    jobType = "Cleaning"
  } else if (lowerText.includes("plumb") || lowerText.includes("pipe") || lowerText.includes("water")) {
    jobType = "Plumbing"
  } else if (lowerText.includes("hair") || lowerText.includes("beauty") || lowerText.includes("style")) {
    jobType = "Beauty"
  }

  // Extract date
  const dateMatch = text.match(/(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})|(\d{4}-\d{2}-\d{2})/i)
  const completedAt = dateMatch ? new Date(dateMatch[0]).toISOString() : null

  // Extract payment mode
  let paymentMode = null
  if (lowerText.includes("mpesa") || lowerText.includes("m-pesa")) {
    paymentMode = "M-Pesa"
  } else if (lowerText.includes("cash")) {
    paymentMode = "Cash"
  } else if (lowerText.includes("bank")) {
    paymentMode = "Bank Transfer"
  }

  return {
    jobType,
    amount,
    currency,
    paymentMode,
    completedAt,
  }
}

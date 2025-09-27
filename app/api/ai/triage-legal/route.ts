import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  try {
    const { text, type } = await request.json()

    // Mock AI legal triage - in real app, this would use LLM
    const mockTriage = {
      category: type || "general",
      severity: "medium",
      confidence: 0.85,
      summary: [
        "This appears to be a contract dispute involving non-payment",
        "Client is claiming work quality issues as reason for non-payment",
        "Documentation of completed work will be crucial for resolution",
      ],
      recommendations: [
        "Document all completed work with photos and timestamps",
        "Send formal payment demand letter via registered mail",
        "Keep all communication in writing going forward",
        "Consider small claims court if amount is under KES 1M",
        "Consult with employment lawyer if pattern continues",
      ],
      estimatedResolution: "2-4 weeks",
      suggestedActions: ["Send demand letter", "Gather evidence", "Consult lawyer"],
      legalPrecedents: [
        "Similar cases typically resolve through mediation",
        "Small claims court has 85% success rate for documented work disputes",
      ],
      nextSteps: [
        {
          action: "Document Evidence",
          priority: "high",
          timeframe: "immediate",
          description: "Gather photos, contracts, and communication records",
        },
        {
          action: "Send Demand Letter",
          priority: "high",
          timeframe: "within 3 days",
          description: "Formal written demand for payment with deadline",
        },
        {
          action: "Legal Consultation",
          priority: "medium",
          timeframe: "within 1 week",
          description: "Consult with lawyer if no response to demand letter",
        },
      ],
      riskFactors: [
        "Client may counter-claim for alleged poor workmanship",
        "Lack of written contract may complicate case",
      ],
      disclaimer:
        "This analysis is for informational purposes only and does not constitute legal advice. Consult with a qualified lawyer for specific legal guidance.",
    }

    return NextResponse.json(mockTriage)
  } catch (error) {
    console.error("Error triaging legal case:", error)
    return NextResponse.json({ error: "Failed to triage legal case" }, { status: 500 })
  }
}

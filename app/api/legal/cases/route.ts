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
    const { type, description, urgency } = await request.json()

    // Mock AI triage analysis
    const aiTriage = await fetch("/api/ai/triage-legal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-demo-user-id": demoUserId,
      },
      body: JSON.stringify({ text: description, type }),
    })

    const triageResult = await aiTriage.json()

    const newCase = {
      id: `case_${Date.now()}`,
      userId: demoUserId,
      type,
      title: `${type.replace("_", " ")} case`,
      description,
      urgency,
      status: "open",
      createdAt: new Date().toISOString(),
      aiTriage: triageResult,
      referrals: ["lawyer_1", "lawyer_2"], // Mock referrals
    }

    return NextResponse.json(newCase, { status: 201 })
  } catch (error) {
    console.error("Error creating legal case:", error)
    return NextResponse.json({ error: "Failed to create legal case" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  try {
    // Mock cases data
    const cases = [
      {
        id: "case_1",
        type: "non_payment",
        title: "Client refusing to pay for completed plumbing work",
        description: "Completed bathroom renovation but client claims work is unsatisfactory and refuses payment.",
        status: "open",
        urgency: "high",
        createdAt: "2024-03-10T10:00:00Z",
        aiTriage: {
          category: "contract_dispute",
          severity: "medium",
          recommendations: [
            "Document all completed work with photos",
            "Send formal payment demand letter",
            "Consider small claims court if amount is under KES 1M",
          ],
          estimatedResolution: "2-4 weeks",
          suggestedActions: ["Send demand letter", "Gather evidence", "Consult lawyer"],
        },
        referrals: ["lawyer_1", "lawyer_2"],
      },
    ]

    return NextResponse.json({ cases })
  } catch (error) {
    console.error("Error fetching legal cases:", error)
    return NextResponse.json({ error: "Failed to fetch legal cases" }, { status: 500 })
  }
}

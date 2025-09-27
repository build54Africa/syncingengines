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
    const { from, to } = await request.json()

    // Mock statement generation
    const statement = {
      id: `stmt_${Date.now()}`,
      userId: demoUserId,
      period: { from, to },
      createdAt: new Date().toISOString(),
      status: "generated",
      pdfUrl: `/api/statements/stmt_${Date.now()}/download`,
      shareToken: `share_${Math.random().toString(36).substring(2, 15)}`,
      shareUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/lender/share_${Math.random().toString(36).substring(2, 15)}`,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
      summary: {
        totalIncome: 125000,
        jobCount: 28,
        averageRating: 4.7,
        onTimeRate: 0.93,
        trustScore: 78,
        clientCount: 15,
        repeatClientRate: 0.4,
      },
      integrityChecks: {
        dataConsistency: "passed",
        duplicateDetection: "passed",
        anomalyFlags: [],
        verificationLevel: "basic",
      },
    }

    return NextResponse.json(statement, { status: 201 })
  } catch (error) {
    console.error("Error generating statement:", error)
    return NextResponse.json({ error: "Failed to generate statement" }, { status: 500 })
  }
}

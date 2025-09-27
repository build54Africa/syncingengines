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
    const { userId, month } = await request.json()

    // Mock anomaly detection - in production this would analyze real user data
    const mockAnalysis = {
      riskLevel: "low" as const,
      anomalies: [
        {
          type: "income_spike",
          severity: "low" as const,
          description: "Income increased by 15% this month",
          confidence: 0.7,
          recommendation: "Normal growth pattern, continue current strategy",
        },
      ],
      insights: [
        {
          type: "performance",
          message: "Your on-time rate improved by 5% this month",
          impact: "positive" as const,
        },
        {
          type: "opportunity",
          message: "Consider requesting ratings for 2 unrated completed jobs",
          impact: "neutral" as const,
        },
      ],
      trustScoreImpact: {
        current: 78,
        potential: 82,
        recommendations: [
          "Complete identity verification to boost trust score by 3 points",
          "Request ratings from recent clients to improve rating component",
        ],
      },
      integrityFlags: [] as string[],
      dataQuality: {
        completeness: 0.85,
        consistency: 0.92,
        accuracy: 0.88,
      },
    }

    return NextResponse.json(mockAnalysis)
  } catch (error) {
    console.error("Error analyzing user metrics:", error)
    return NextResponse.json({ error: "Failed to analyze metrics" }, { status: 500 })
  }
}

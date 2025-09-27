import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  try {
    // Mock contextual tips based on user behavior
    const mockTips = {
      tips: [
        {
          id: "rating_reminder",
          type: "action",
          priority: "high",
          title: "Request Missing Ratings",
          message: "You have 3 completed jobs without ratings. Request feedback to boost your trust score.",
          action: "View Unrated Jobs",
          category: "trust_building",
        },
        {
          id: "peak_hours",
          type: "insight",
          priority: "medium",
          title: "Peak Earning Hours",
          message:
            "Your highest-paying jobs typically come between 2-6 PM. Consider focusing your availability during these hours.",
          category: "optimization",
        },
        {
          id: "client_response",
          type: "warning",
          priority: "medium",
          title: "Response Rate Alert",
          message: "Your client response rate dropped to 85% this month. Quick responses help maintain trust.",
          category: "communication",
        },
      ],
      personalizedInsights: {
        topPerformingJobType: "Plumbing repairs",
        averageJobValue: 2500,
        bestDayOfWeek: "Saturday",
        improvementArea: "Client communication",
      },
    }

    return NextResponse.json(mockTips)
  } catch (error) {
    console.error("Error generating tips:", error)
    return NextResponse.json({ error: "Failed to generate tips" }, { status: 500 })
  }
}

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
    const { searchParams } = new URL(request.url)
    const months = Number.parseInt(searchParams.get("months") || "3")

    // Mock income forecast using simple trend analysis
    const mockForecast = {
      forecast: [
        { month: "2024-04", predicted: 45000, confidence: 0.8, lower: 38000, upper: 52000 },
        { month: "2024-05", predicted: 47000, confidence: 0.75, lower: 39000, upper: 55000 },
        { month: "2024-06", predicted: 49000, confidence: 0.7, lower: 40000, upper: 58000 },
      ].slice(0, months),
      trend: "increasing",
      seasonality: {
        detected: true,
        pattern: "Higher earnings in month-end periods",
      },
      recommendations: [
        "Consider taking on more jobs during peak demand periods",
        "Build client relationships for consistent repeat business",
      ],
      disclaimer:
        "This is an experimental forecast based on historical patterns. Actual results may vary significantly.",
    }

    return NextResponse.json(mockForecast)
  } catch (error) {
    console.error("Error generating income forecast:", error)
    return NextResponse.json({ error: "Failed to generate forecast" }, { status: 500 })
  }
}

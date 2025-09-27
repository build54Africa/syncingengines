import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")
  const { searchParams } = new URL(request.url)
  const month = searchParams.get("month") || new Date().toISOString().slice(0, 7)

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  // Mock monthly metrics
  const mockMetrics = {
    month,
    jobs: {
      total: 12,
      completed: 11,
      cancelled: 1,
      pending: 0,
    },
    income: {
      total: 18500,
      average: 1541.67,
      currency: "KES",
    },
    ratings: {
      average: 4.6,
      count: 10,
      distribution: {
        5: 6,
        4: 3,
        3: 1,
        2: 0,
        1: 0,
      },
    },
    performance: {
      onTimeRate: 92,
      responseRate: 85,
      completionRate: 91.7,
    },
    topCategories: [
      { category: "Transport", jobs: 8, income: 12500 },
      { category: "Delivery", jobs: 3, income: 4000 },
      { category: "Other", jobs: 1, income: 2000 },
    ],
  }

  return NextResponse.json(mockMetrics)
}

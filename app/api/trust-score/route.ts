import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  // Mock trust score calculation
  const mockTrustScore = {
    score: 78,
    breakdown: {
      avgRating: { value: 4.6, weight: 40, points: 37 },
      jobVolume: { value: 12, weight: 25, points: 15 },
      onTimeRate: { value: 92, weight: 15, points: 14 },
      verifiedBadges: { value: 2, weight: 10, points: 7 },
      clientResponse: { value: 85, weight: 10, points: 9 },
    },
    level: "Good",
    nextLevel: "Excellent",
    pointsToNext: 2,
    lastCalculated: new Date().toISOString(),
    trends: {
      thisMonth: 78,
      lastMonth: 75,
      change: 3,
    },
  }

  return NextResponse.json(mockTrustScore)
}

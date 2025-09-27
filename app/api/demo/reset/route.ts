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
    // Mock reset demo data - in real app, this would reset user's data to initial state
    const resetResult = {
      userId: demoUserId,
      resetAt: new Date().toISOString(),
      itemsReset: {
        jobs: 15,
        ratings: 12,
        expenses: 8,
        statements: 2,
        legalCases: 1,
        importBatches: 3,
      },
      message: "Demo data has been reset to initial state",
    }

    return NextResponse.json(resetResult)
  } catch (error) {
    console.error("Error resetting demo data:", error)
    return NextResponse.json({ error: "Failed to reset demo data" }, { status: 500 })
  }
}

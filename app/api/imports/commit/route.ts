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
    const { importBatchId, selectedJobs } = await request.json()

    // In a real app, this would:
    // 1. Create Job records for selected jobs
    // 2. Update the ImportBatch status
    // 3. Recalculate trust score
    // 4. Return results

    // Mock successful import
    const mockResults = {
      createdJobs: selectedJobs.length,
      errors: [],
      importBatchId,
    }

    return NextResponse.json(mockResults)
  } catch (error) {
    console.error("Commit error:", error)
    return NextResponse.json({ error: "Failed to commit import" }, { status: 500 })
  }
}

import { type NextRequest, NextResponse } from "next/server"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { approve } = await request.json()
    const badgeId = params.id

    // Mock badge approval/rejection
    const result = {
      badgeId,
      status: approve ? "approved" : "rejected",
      updatedAt: new Date().toISOString(),
    }

    // In real app, this would update the database and potentially
    // trigger notifications to the user
    console.log(`Badge ${badgeId} ${approve ? "approved" : "rejected"}`)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Error updating badge:", error)
    return NextResponse.json({ error: "Failed to update badge" }, { status: 500 })
  }
}

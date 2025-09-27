import { type NextRequest, NextResponse } from "next/server"
import { getDemoUser } from "@/lib/demo"

export async function GET(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  const user = getDemoUser(demoUserId)
  if (!user) {
    return NextResponse.json({ error: "Invalid demo user ID" }, { status: 404 })
  }

  return NextResponse.json(user)
}

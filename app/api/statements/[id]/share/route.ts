import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  try {
    const statementId = params.id

    // Mock share link generation
    const shareToken = `share_${Math.random().toString(36).substring(2, 15)}`
    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/lender/${shareToken}`

    return NextResponse.json({
      shareUrl,
      token: shareToken,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    })
  } catch (error) {
    console.error("Error creating share link:", error)
    return NextResponse.json({ error: "Failed to create share link" }, { status: 500 })
  }
}

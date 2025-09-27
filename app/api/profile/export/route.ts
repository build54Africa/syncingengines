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
    // Mock export data - in real app, this would gather all user data
    const exportData = {
      exportedAt: new Date().toISOString(),
      userId: demoUserId,
      profile: {
        name: "Musa Ochieng",
        phone: "+254 712 345 678",
        email: "musa.ochieng@example.com",
        trade: "Plumber",
        location: "Nairobi, Kenya",
        joinedAt: "2024-01-15T10:00:00Z",
      },
      jobs: [
        {
          id: "job_1",
          jobType: "Plumbing repair",
          amount: 2500,
          currency: "KES",
          status: "completed",
          createdAt: "2024-03-15T09:00:00Z",
        },
        // ... more jobs
      ],
      ratings: [
        {
          id: "rating_1",
          jobId: "job_1",
          stars: 5,
          comment: "Excellent work",
          createdAt: "2024-03-15T15:00:00Z",
        },
        // ... more ratings
      ],
      statements: [
        {
          id: "stmt_1",
          period: { from: "2024-01-01", to: "2024-03-31" },
          totalIncome: 125000,
          jobCount: 28,
          createdAt: "2024-03-15T10:00:00Z",
        },
        // ... more statements
      ],
      trustScore: {
        current: 78,
        breakdown: {
          avgRating: 31.2,
          jobCount: 20.0,
          onTimeRate: 13.95,
          badges: 8.0,
          clientResponse: 5.0,
        },
        lastUpdated: "2024-03-16T12:00:00Z",
      },
      legalCases: [
        {
          id: "case_1",
          type: "non_payment",
          status: "open",
          createdAt: "2024-03-10T10:00:00Z",
        },
      ],
      metadata: {
        version: "1.0",
        format: "gigmate-export",
        disclaimer: "This export contains demo data for demonstration purposes only.",
      },
    }

    const jsonString = JSON.stringify(exportData, null, 2)
    const buffer = Buffer.from(jsonString, "utf-8")

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": 'attachment; filename="gigmate-data-export.json"',
      },
    })
  } catch (error) {
    console.error("Error exporting profile data:", error)
    return NextResponse.json({ error: "Failed to export profile data" }, { status: 500 })
  }
}

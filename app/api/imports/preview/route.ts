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
    const { importBatchId, mapping } = await request.json()

    // Mock AI parsing results
    const mockParsedJobs = [
      {
        id: "parsed_1",
        title: "Airport pickup service",
        jobType: "Transport",
        amount: 1500,
        currency: "KES",
        date: "2024-01-15",
        clientName: "John Kamau",
        description: "Pick up client from JKIA to Westlands",
        location: "Nairobi",
        confidence: 0.95,
        aiFlags: [],
        isDuplicate: false,
      },
      {
        id: "parsed_2",
        title: "Hospital emergency transport",
        jobType: "Transport",
        amount: 800,
        currency: "KES",
        date: "2024-01-12",
        clientName: "Mary Njeri",
        description: "Rush patient to Kenyatta Hospital",
        location: "Nairobi",
        confidence: 0.88,
        aiFlags: [],
        isDuplicate: false,
      },
      {
        id: "parsed_3",
        title: "Shopping trip",
        jobType: "Transport",
        amount: 600,
        currency: "KES",
        date: "2024-01-10",
        clientName: "Peter Mwangi",
        description: "Take client to Sarit Centre and back",
        location: "Nairobi",
        confidence: 0.92,
        aiFlags: [],
        isDuplicate: false,
      },
      {
        id: "parsed_4",
        title: "Document delivery",
        jobType: "Delivery",
        amount: 400,
        currency: "KES",
        date: "2024-01-08",
        clientName: "Legal Associates",
        description: "Deliver contracts to law firm in CBD",
        location: "Nairobi",
        confidence: 0.85,
        aiFlags: [],
        isDuplicate: false,
      },
      {
        id: "parsed_5",
        title: "Airport pickup service",
        jobType: "Transport",
        amount: 1500,
        currency: "KES",
        date: "2024-01-15",
        clientName: "John Kamau",
        description: "Pick up client from JKIA to Westlands",
        location: "Nairobi",
        confidence: 0.95,
        aiFlags: ["Similar to existing job"],
        isDuplicate: true,
      },
    ]

    return NextResponse.json({
      parsedJobs: mockParsedJobs,
      summary: {
        total: mockParsedJobs.length,
        duplicates: mockParsedJobs.filter((job) => job.isDuplicate).length,
        lowConfidence: mockParsedJobs.filter((job) => job.confidence < 0.7).length,
      },
    })
  } catch (error) {
    console.error("Preview error:", error)
    return NextResponse.json({ error: "Failed to parse jobs" }, { status: 500 })
  }
}

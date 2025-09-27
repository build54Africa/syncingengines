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
    const from = searchParams.get("from")
    const to = searchParams.get("to")
    const type = searchParams.get("type")
    const status = searchParams.get("status")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    // Mock job data - in real app, this would query the database
    const mockJobs = [
      {
        id: "job_1",
        jobType: "Plumbing repair",
        description: "Fixed kitchen sink leak",
        amount: 2500,
        currency: "KES",
        status: "completed",
        clientName: "Mary Wanjiku",
        clientPhone: "+254712345678",
        startedAt: "2024-03-15T09:00:00Z",
        completedAt: "2024-03-15T11:30:00Z",
        location: "Westlands, Nairobi",
        rating: 5,
        ratingComment: "Excellent work, very professional",
        paymentStatus: "paid",
        createdAt: "2024-03-15T08:00:00Z",
      },
      {
        id: "job_2",
        jobType: "Electrical installation",
        description: "Installed new power outlets",
        amount: 3500,
        currency: "KES",
        status: "completed",
        clientName: "John Kamau",
        clientPhone: "+254723456789",
        startedAt: "2024-03-14T14:00:00Z",
        completedAt: "2024-03-14T17:00:00Z",
        location: "Karen, Nairobi",
        rating: null,
        paymentStatus: "paid",
        createdAt: "2024-03-14T13:00:00Z",
      },
      {
        id: "job_3",
        jobType: "Plumbing maintenance",
        description: "Monthly pipe inspection",
        amount: 1500,
        currency: "KES",
        status: "in_progress",
        clientName: "Grace Muthoni",
        clientPhone: "+254734567890",
        startedAt: "2024-03-16T10:00:00Z",
        location: "Kilimani, Nairobi",
        paymentStatus: "pending",
        createdAt: "2024-03-16T09:00:00Z",
      },
    ]

    // Apply filters
    let filteredJobs = mockJobs
    if (type) {
      filteredJobs = filteredJobs.filter((job) => job.jobType.toLowerCase().includes(type.toLowerCase()))
    }
    if (status) {
      filteredJobs = filteredJobs.filter((job) => job.status === status)
    }

    // Pagination
    const startIndex = (page - 1) * limit
    const paginatedJobs = filteredJobs.slice(startIndex, startIndex + limit)

    return NextResponse.json({
      jobs: paginatedJobs,
      pagination: {
        page,
        limit,
        total: filteredJobs.length,
        totalPages: Math.ceil(filteredJobs.length / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  try {
    const jobData = await request.json()

    // Mock job creation
    const newJob = {
      id: `job_${Date.now()}`,
      ...jobData,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date().toISOString(),
      userId: demoUserId,
    }

    return NextResponse.json(newJob, { status: 201 })
  } catch (error) {
    console.error("Error creating job:", error)
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 })
  }
}

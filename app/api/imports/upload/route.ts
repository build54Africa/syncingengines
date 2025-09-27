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
    const formData = await request.formData()
    const file = formData.get("file") as File
    const source = formData.get("source") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // In a real app, this would:
    // 1. Save the file to storage
    // 2. Create an ImportBatch record
    // 3. Parse the file and extract sample rows
    // 4. Return the batch ID and sample data

    // Mock response for demo
    const mockSampleRows = generateMockSampleData(source)

    return NextResponse.json({
      importBatchId: `batch_${Date.now()}`,
      sampleRows: mockSampleRows,
      message: "File uploaded successfully",
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Upload failed" }, { status: 500 })
  }
}

function generateMockSampleData(source: string) {
  switch (source) {
    case "whatsapp":
      return [
        ["2024-01-15 08:30", "Airport pickup job - KES 1500", "John Kamau", "Transport"],
        ["2024-01-12 14:45", "Hospital emergency - KES 800", "Mary Njeri", "Transport"],
        ["2024-01-10 10:00", "Shopping trip to Sarit - KES 600", "Peter Mwangi", "Transport"],
      ]
    case "csv":
      return [
        ["2024-01-15", "Transport", "Airport pickup", "1500", "KES", "John Kamau", "Nairobi"],
        ["2024-01-12", "Transport", "Hospital emergency", "800", "KES", "Mary Njeri", "Nairobi"],
        ["2024-01-10", "Transport", "Shopping trip", "600", "KES", "Peter Mwangi", "Nairobi"],
      ]
    case "json":
      return [
        ["Transport", "Airport pickup", "1500", "2024-01-15", "John Kamau"],
        ["Transport", "Hospital emergency", "800", "2024-01-12", "Mary Njeri"],
        ["Transport", "Shopping trip", "600", "2024-01-10", "Peter Mwangi"],
      ]
    default:
      return []
  }
}

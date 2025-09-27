import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const demoUserId = request.headers.get("x-demo-user-id")

  if (!demoUserId) {
    return NextResponse.json(
      { error: "No demo user selected", hint: "This is a demo; reload the homepage." },
      { status: 400 },
    )
  }

  // Mock sample data based on import batch ID
  const mockData = {
    headers: ["Date", "Job Type", "Description", "Amount", "Currency", "Client", "Location"],
    rows: [
      ["2024-01-15", "Transport", "Airport pickup", "1500", "KES", "John Kamau", "Nairobi"],
      ["2024-01-12", "Transport", "Hospital emergency", "800", "KES", "Mary Njeri", "Nairobi"],
      ["2024-01-10", "Transport", "Shopping trip", "600", "KES", "Peter Mwangi", "Nairobi"],
      ["2024-01-08", "Delivery", "Document delivery", "400", "KES", "Legal Associates", "CBD"],
      ["2024-01-05", "Transport", "Wedding transport", "2000", "KES", "David Kiprop", "Nairobi"],
    ],
  }

  return NextResponse.json(mockData)
}

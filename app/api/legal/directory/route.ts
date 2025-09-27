import { type NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const region = request.nextUrl.searchParams.get("region")
    const topic = request.nextUrl.searchParams.get("topic")

    // Mock legal directory
    const directory = [
      {
        id: "lawyer_1",
        name: "Advocate Sarah Mwangi",
        specialties: ["Employment Law", "Contract Disputes", "Personal Injury"],
        location: "Nairobi CBD",
        region: "nairobi",
        phone: "+254 700 123 456",
        email: "s.mwangi@legalaid.co.ke",
        rating: 4.8,
        reviewCount: 127,
        consultationFee: "KES 3,000",
        languages: ["English", "Swahili"],
        verified: true,
        experience: "8 years",
        description: "Specializes in gig worker rights and employment disputes",
      },
      {
        id: "lawyer_2",
        name: "Advocate John Kiprotich",
        specialties: ["Labour Law", "Business Registration", "Debt Recovery"],
        location: "Westlands, Nairobi",
        region: "nairobi",
        phone: "+254 722 987 654",
        email: "j.kiprotich@lawfirm.co.ke",
        rating: 4.6,
        reviewCount: 89,
        consultationFee: "KES 2,500",
        languages: ["English", "Swahili", "Kalenjin"],
        verified: true,
        experience: "12 years",
        description: "Expert in small business law and debt collection",
      },
      {
        id: "lawyer_3",
        name: "Advocate Grace Wanjiku",
        specialties: ["Personal Injury", "Insurance Claims", "Medical Negligence"],
        location: "Mombasa",
        region: "mombasa",
        phone: "+254 733 456 789",
        email: "g.wanjiku@coastlaw.co.ke",
        rating: 4.9,
        reviewCount: 156,
        consultationFee: "KES 3,500",
        languages: ["English", "Swahili"],
        verified: true,
        experience: "15 years",
        description: "Leading personal injury lawyer with focus on workplace accidents",
      },
    ]

    // Apply filters
    let filteredDirectory = directory
    if (region) {
      filteredDirectory = filteredDirectory.filter((lawyer) => lawyer.region === region)
    }
    if (topic) {
      filteredDirectory = filteredDirectory.filter((lawyer) =>
        lawyer.specialties.some((specialty) => specialty.toLowerCase().includes(topic.toLowerCase())),
      )
    }

    return NextResponse.json({ lawyers: filteredDirectory })
  } catch (error) {
    console.error("Error fetching legal directory:", error)
    return NextResponse.json({ error: "Failed to fetch legal directory" }, { status: 500 })
  }
}

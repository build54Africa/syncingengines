// Core types for the GigMate platform
export interface User {
  id: string
  name: string
  email: string
  phone: string
  profilePhoto?: string
  trade: string
  languages: string[]
  location: string
  isDemo: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Job {
  id: string
  userId: string
  jobType: string
  title: string
  description: string
  amount: number
  currency: string
  paymentMode?: string
  status: "pending" | "in_progress" | "completed" | "cancelled"
  startedAt?: Date
  completedAt?: Date
  clientName?: string
  clientPhone?: string
  location?: string
  notes?: string
  parsedFromText: boolean
  ratingToken?: string
  createdAt: Date
  updatedAt: Date
}

export interface Rating {
  id: string
  jobId: string
  token: string
  stars: number
  reviewText?: string
  raterHash: string
  isUsed: boolean
  createdAt: Date
}

export interface ImportBatch {
  id: string
  userId: string
  source: "csv" | "txt" | "json" | "whatsapp_export"
  originalName: string
  status: "uploaded" | "parsed" | "committed" | "failed"
  totalRows?: number
  createdJobs?: number
  errorsJson?: any
  createdAt: Date
}

export interface TrustScore {
  userId: string
  score: number
  avgRating: number
  jobCount: number
  onTimeRate: number
  approvedBadges: number
  clientResponseRate: number
  lastCalculated: Date
}

export interface Statement {
  id: string
  userId: string
  fromDate: Date
  toDate: Date
  pdfUrl: string
  shareToken: string
  expiresAt?: Date
  isRevoked: boolean
  createdAt: Date
}

export interface Badge {
  id: string
  userId: string
  kind: "id_verified" | "trade_certified" | "phone_verified"
  status: "pending" | "approved" | "rejected"
  documentUrl?: string
  approvedAt?: Date
  createdAt: Date
}

export interface LegalCase {
  id: string
  userId: string
  type: "non_payment" | "accident" | "licensing" | "harassment" | "contract"
  description: string
  status: "open" | "in_progress" | "resolved" | "closed"
  severity: "low" | "medium" | "high"
  aiSummary?: string
  referralId?: string
  createdAt: Date
  updatedAt: Date
}

export interface LegalDirectory {
  id: string
  name: string
  specialty: string
  region: string
  phone: string
  email?: string
  languages: string[]
  isActive: boolean
  createdAt: Date
}

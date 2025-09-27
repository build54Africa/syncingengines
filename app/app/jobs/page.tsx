"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddJobDialog } from "@/components/add-job-dialog"
import { ImportJobsDialog } from "@/components/import-jobs-dialog"
import {
  Plus,
  Search,
  Upload,
  Calendar,
  MapPin,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Briefcase,
} from "lucide-react"

// Mock jobs data
const mockJobs = [
  {
    id: "1",
    title: "Airport pickup",
    jobType: "Transport",
    description: "Pick up client from JKIA to Westlands",
    amount: 1500,
    currency: "KES",
    status: "completed",
    startedAt: "2024-01-15T08:00:00Z",
    completedAt: "2024-01-15T08:45:00Z",
    clientName: "John Kamau",
    location: "Nairobi",
    rating: 5,
    createdAt: "2024-01-15T07:30:00Z",
  },
  {
    id: "2",
    title: "Hospital emergency",
    jobType: "Transport",
    description: "Rush patient to Kenyatta Hospital",
    amount: 800,
    currency: "KES",
    status: "completed",
    startedAt: "2024-01-12T14:30:00Z",
    completedAt: "2024-01-12T14:55:00Z",
    clientName: "Mary Njeri",
    location: "Nairobi",
    rating: 4,
    createdAt: "2024-01-12T14:15:00Z",
  },
  {
    id: "3",
    title: "Shopping trip",
    jobType: "Transport",
    description: "Take client to Sarit Centre and back",
    amount: 600,
    currency: "KES",
    status: "in_progress",
    startedAt: "2024-01-20T10:00:00Z",
    clientName: "Peter Mwangi",
    location: "Nairobi",
    createdAt: "2024-01-20T09:45:00Z",
  },
  {
    id: "4",
    title: "Document delivery",
    jobType: "Delivery",
    description: "Deliver contracts to law firm in CBD",
    amount: 400,
    currency: "KES",
    status: "pending",
    clientName: "Legal Associates Ltd",
    location: "Nairobi",
    createdAt: "2024-01-21T16:00:00Z",
  },
]

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    variant: "secondary" as const,
    color: "text-muted-foreground",
  },
  in_progress: {
    label: "In Progress",
    icon: AlertCircle,
    variant: "default" as const,
    color: "text-primary",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle,
    variant: "default" as const,
    color: "text-success",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    variant: "destructive" as const,
    color: "text-destructive",
  },
}

export default function JobsPage() {
  const [jobs, setJobs] = useState(mockJobs)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.clientName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || job.status === statusFilter
    const matchesType = typeFilter === "all" || job.jobType === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatCurrency = (amount: number, currency: string) => {
    return `${currency} ${amount.toLocaleString()}`
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1>
          <p className="text-muted-foreground">Manage your jobs and track your work history</p>
        </div>
        <div className="flex gap-2">
          <ImportJobsDialog>
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Import Messages
            </Button>
          </ImportJobsDialog>
          <AddJobDialog>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Job
            </Button>
          </AddJobDialog>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, clients, or descriptions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
                <SelectItem value="Delivery">Delivery</SelectItem>
                <SelectItem value="Cleaning">Cleaning</SelectItem>
                <SelectItem value="Plumbing">Plumbing</SelectItem>
                <SelectItem value="Beauty">Beauty</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Jobs List */}
      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-muted-foreground">
                <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No jobs found</h3>
                <p>Try adjusting your search or filters, or add a new job.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          filteredJobs.map((job) => {
            const statusInfo = statusConfig[job.status as keyof typeof statusConfig]
            const StatusIcon = statusInfo.icon

            return (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{job.title}</h3>
                          <p className="text-muted-foreground">{job.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">{formatCurrency(job.amount, job.currency)}</p>
                          {job.rating && (
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{job.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <StatusIcon className={`h-4 w-4 ${statusInfo.color}`} />
                          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>Created {formatDate(job.createdAt)}</span>
                        </div>
                        {job.completedAt && (
                          <div className="flex items-center gap-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>Completed {formatDate(job.completedAt)}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="text-sm">
                          <span className="font-medium">Client:</span> {job.clientName}
                        </div>
                        <div className="flex gap-2">
                          {job.status === "completed" && !job.rating && (
                            <Button variant="outline" size="sm">
                              Generate Rating Link
                            </Button>
                          )}
                          {job.status === "pending" && (
                            <Button variant="outline" size="sm">
                              Start Job
                            </Button>
                          )}
                          {job.status === "in_progress" && <Button size="sm">Mark Complete</Button>}
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertTriangle,
  Users,
  FileText,
  Scale,
  TrendingUp,
  Shield,
  CheckCircle,
  XCircle,
  BarChart3,
} from "lucide-react"

export default function AdminDashboard() {
  const [selectedUser, setSelectedUser] = useState<string | null>(null)

  const systemMetrics = {
    totalUsers: 1247,
    activeUsers: 892,
    totalJobs: 15634,
    completedJobs: 14201,
    averageTrustScore: 76.3,
    pendingBadges: 23,
    openLegalCases: 8,
    flaggedActivities: 12,
  }

  const pendingBadges = [
    {
      id: "badge_1",
      userId: "user_1",
      userName: "Musa Ochieng",
      badgeType: "ID Verified",
      submittedAt: "2024-03-15T10:00:00Z",
      documents: ["national_id.pdf", "selfie.jpg"],
      status: "pending",
    },
    {
      id: "badge_2",
      userId: "user_2",
      userName: "Grace Wanjiku",
      badgeType: "Trade Certified",
      submittedAt: "2024-03-14T15:30:00Z",
      documents: ["plumbing_cert.pdf", "training_cert.pdf"],
      status: "pending",
    },
  ]

  const flaggedActivities = [
    {
      id: "flag_1",
      userId: "user_3",
      userName: "John Kamau",
      type: "income_spike",
      description: "Income increased by 300% in one week",
      severity: "medium",
      flaggedAt: "2024-03-16T09:00:00Z",
      status: "open",
    },
    {
      id: "flag_2",
      userId: "user_4",
      userName: "Mary Njeri",
      type: "duplicate_jobs",
      description: "3 identical jobs logged within 10 minutes",
      severity: "high",
      flaggedAt: "2024-03-15T14:20:00Z",
      status: "investigating",
    },
  ]

  const recentImports = [
    {
      id: "import_1",
      userId: "user_1",
      userName: "Musa Ochieng",
      source: "whatsapp_export",
      totalRows: 45,
      createdJobs: 38,
      errors: 7,
      createdAt: "2024-03-16T11:00:00Z",
      status: "completed",
    },
    {
      id: "import_2",
      userId: "user_2",
      userName: "Grace Wanjiku",
      source: "csv",
      totalRows: 23,
      createdJobs: 23,
      errors: 0,
      createdAt: "2024-03-15T16:45:00Z",
      status: "completed",
    },
  ]

  const handleApproveBadge = async (badgeId: string, approve: boolean) => {
    try {
      const response = await fetch(`/api/admin/badges/${badgeId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ approve }),
      })

      if (response.ok) {
        // Update UI or refetch data
        console.log(`Badge ${badgeId} ${approve ? "approved" : "rejected"}`)
      }
    } catch (error) {
      console.error("Error updating badge:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Banner */}
      <div className="border-b bg-red-50 px-4 py-2 text-center text-sm text-red-800">
        <Shield className="mr-2 inline h-4 w-4" />
        Demo Admin (no auth) - This is a demonstration of the admin dashboard
      </div>

      <div className="container mx-auto space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users, badges, content, and monitor system health</p>
        </div>

        {/* System Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemMetrics.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {systemMetrics.activeUsers} active (
                {Math.round((systemMetrics.activeUsers / systemMetrics.totalUsers) * 100)}%)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemMetrics.totalJobs.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((systemMetrics.completedJobs / systemMetrics.totalJobs) * 100)}% completion rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Trust Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemMetrics.averageTrustScore}</div>
              <Progress value={systemMetrics.averageTrustScore} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Actions</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {systemMetrics.pendingBadges + systemMetrics.openLegalCases + systemMetrics.flaggedActivities}
              </div>
              <p className="text-xs text-muted-foreground">
                {systemMetrics.pendingBadges} badges, {systemMetrics.openLegalCases} legal,{" "}
                {systemMetrics.flaggedActivities} flags
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="badges" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="flags">Flags</TabsTrigger>
            <TabsTrigger value="imports">Imports</TabsTrigger>
            <TabsTrigger value="legal">Legal</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="badges" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Pending Badge Approvals
                </CardTitle>
                <CardDescription>Review and approve user verification badges</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Badge Type</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Documents</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingBadges.map((badge) => (
                      <TableRow key={badge.id}>
                        <TableCell className="font-medium">{badge.userName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{badge.badgeType}</Badge>
                        </TableCell>
                        <TableCell>{new Date(badge.submittedAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {badge.documents.map((doc) => (
                              <Badge key={doc} variant="secondary" className="text-xs">
                                {doc}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleApproveBadge(badge.id, true)}>
                              <CheckCircle className="mr-1 h-3 w-3" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleApproveBadge(badge.id, false)}>
                              <XCircle className="mr-1 h-3 w-3" />
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flags" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Flagged Activities
                </CardTitle>
                <CardDescription>Review anomalies and suspicious activities</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {flaggedActivities.map((flag) => (
                      <TableRow key={flag.id}>
                        <TableCell className="font-medium">{flag.userName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{flag.type.replace("_", " ")}</Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{flag.description}</TableCell>
                        <TableCell>
                          <Badge variant={flag.severity === "high" ? "destructive" : "secondary"}>
                            {flag.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{flag.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              Investigate
                            </Button>
                            <Button size="sm" variant="outline">
                              Dismiss
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="imports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Recent Imports
                </CardTitle>
                <CardDescription>Monitor job import activities and success rates</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Total Rows</TableHead>
                      <TableHead>Created Jobs</TableHead>
                      <TableHead>Errors</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentImports.map((importBatch) => (
                      <TableRow key={importBatch.id}>
                        <TableCell className="font-medium">{importBatch.userName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{importBatch.source.replace("_", " ")}</Badge>
                        </TableCell>
                        <TableCell>{importBatch.totalRows}</TableCell>
                        <TableCell>{importBatch.createdJobs}</TableCell>
                        <TableCell>
                          {importBatch.errors > 0 ? (
                            <Badge variant="destructive">{importBatch.errors}</Badge>
                          ) : (
                            <span className="text-muted-foreground">0</span>
                          )}
                        </TableCell>
                        <TableCell>{new Date(importBatch.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Badge variant={importBatch.status === "completed" ? "default" : "secondary"}>
                            {importBatch.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="legal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5" />
                  Legal Case Management
                </CardTitle>
                <CardDescription>Monitor legal cases and directory management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-medium">Open Legal Cases</h4>
                    <div className="space-y-2">
                      {[
                        { id: "case_1", type: "Non-payment", user: "Musa Ochieng", priority: "high" },
                        { id: "case_2", type: "Contract dispute", user: "Grace Wanjiku", priority: "medium" },
                      ].map((legalCase) => (
                        <div key={legalCase.id} className="flex items-center justify-between rounded-lg border p-3">
                          <div>
                            <p className="font-medium">{legalCase.type}</p>
                            <p className="text-sm text-muted-foreground">{legalCase.user}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={legalCase.priority === "high" ? "destructive" : "secondary"}>
                              {legalCase.priority}
                            </Badge>
                            <Button size="sm" variant="outline">
                              Review
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Legal Directory Stats</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Total Lawyers</span>
                        <span className="font-medium">24</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Verified Lawyers</span>
                        <span className="font-medium">18</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Pending Verification</span>
                        <span className="font-medium">6</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Average Rating</span>
                        <span className="font-medium">4.7</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full">
                      Manage Directory
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    User Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm">This Month</span>
                      <span className="font-medium">+127 users</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Last Month</span>
                      <span className="font-medium">+98 users</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Growth Rate</span>
                      <span className="font-medium text-green-600">+29.6%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">System Uptime</span>
                      <Badge variant="default">99.9%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">API Response Time</span>
                      <span className="font-medium">&lt; 200ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Error Rate</span>
                      <Badge variant="default">0.1%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

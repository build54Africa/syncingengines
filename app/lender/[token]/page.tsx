import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Download, Shield, Star, TrendingUp, Users, AlertTriangle } from "lucide-react"
import { format } from "date-fns"

interface LenderViewProps {
  params: { token: string }
}

export default async function LenderView({ params }: LenderViewProps) {
  // Mock data - in real app, fetch based on token
  const statement = {
    id: "stmt_demo",
    workerName: "Musa Ochieng",
    trade: "Plumber",
    location: "Nairobi, Kenya",
    period: {
      from: "2024-01-01",
      to: "2024-03-31",
    },
    summary: {
      totalIncome: 125000,
      jobCount: 28,
      averageRating: 4.7,
      onTimeRate: 0.93,
      trustScore: 78,
      clientCount: 15,
      repeatClientRate: 0.4,
    },
    monthlyBreakdown: [
      { month: "Jan 2024", income: 38000, jobs: 8 },
      { month: "Feb 2024", income: 42000, jobs: 10 },
      { month: "Mar 2024", income: 45000, jobs: 10 },
    ],
    ratingDistribution: {
      5: 18,
      4: 7,
      3: 2,
      2: 1,
      1: 0,
    },
    integrityChecks: {
      dataConsistency: "passed",
      duplicateDetection: "passed",
      anomalyFlags: [],
      verificationLevel: "basic",
    },
    badges: ["ID Verified", "Trade Certified"],
    createdAt: "2024-03-15T10:00:00Z",
    expiresAt: "2024-04-15T10:00:00Z",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Demo Banner */}
      <div className="border-b bg-orange-50 px-4 py-2 text-center text-sm text-orange-800">
        <Shield className="mr-2 inline h-4 w-4" />
        Public demo share link - This is a demonstration of the lender view
      </div>

      <div className="container mx-auto max-w-4xl space-y-6 p-6">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">GigMate Statement</h1>
              <p className="text-muted-foreground">Professional income and trust report</p>
            </div>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Generated: {format(new Date(statement.createdAt), "PPP")}</span>
            <span>•</span>
            <span>Expires: {format(new Date(statement.expiresAt), "PPP")}</span>
          </div>
        </div>

        {/* Worker Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{statement.workerName}</span>
              <div className="flex gap-2">
                {statement.badges.map((badge) => (
                  <Badge key={badge} variant="secondary">
                    {badge}
                  </Badge>
                ))}
              </div>
            </CardTitle>
            <CardDescription>
              {statement.trade} • {statement.location}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Trust Score</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{statement.summary.trustScore}</span>
                  <Progress value={statement.summary.trustScore} className="flex-1" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-2xl font-bold">{statement.summary.averageRating}</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">On-Time Rate</p>
                <span className="text-2xl font-bold">{Math.round(statement.summary.onTimeRate * 100)}%</span>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Repeat Clients</p>
                <span className="text-2xl font-bold">{Math.round(statement.summary.repeatClientRate * 100)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Income Summary */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Income Summary
              </CardTitle>
              <CardDescription>
                {format(new Date(statement.period.from), "MMM yyyy")} -{" "}
                {format(new Date(statement.period.to), "MMM yyyy")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                  <p className="text-2xl font-bold">KES {statement.summary.totalIncome.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Jobs Completed</p>
                  <p className="text-2xl font-bold">{statement.summary.jobCount}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Unique Clients</p>
                  <p className="text-2xl font-bold">{statement.summary.clientCount}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg per Job</p>
                  <p className="text-2xl font-bold">
                    KES {Math.round(statement.summary.totalIncome / statement.summary.jobCount).toLocaleString()}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <p className="font-medium">Monthly Breakdown</p>
                {statement.monthlyBreakdown.map((month) => (
                  <div key={month.month} className="flex items-center justify-between">
                    <span className="text-sm">{month.month}</span>
                    <div className="text-right">
                      <p className="font-medium">KES {month.income.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{month.jobs} jobs</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Client Ratings
              </CardTitle>
              <CardDescription>Feedback from {statement.summary.clientCount} clients</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {Object.entries(statement.ratingDistribution)
                  .reverse()
                  .map(([rating, count]) => (
                    <div key={rating} className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-medium">{rating}</span>
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      </div>
                      <Progress value={(count / statement.summary.jobCount) * 100} className="flex-1" />
                      <span className="text-sm text-muted-foreground">{count}</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Integrity Checks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Data Integrity
            </CardTitle>
            <CardDescription>Automated verification and consistency checks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Data Consistency</p>
                  <p className="text-sm text-muted-foreground">Passed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Duplicate Detection</p>
                  <p className="text-sm text-muted-foreground">Passed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <Shield className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Verification Level</p>
                  <p className="text-sm text-muted-foreground">Basic</p>
                </div>
              </div>
            </div>

            {statement.integrityChecks.anomalyFlags.length === 0 ? (
              <div className="mt-4 rounded-lg bg-green-50 p-3">
                <p className="text-sm text-green-800">No integrity issues detected</p>
              </div>
            ) : (
              <div className="mt-4 space-y-2">
                {statement.integrityChecks.anomalyFlags.map((flag, index) => (
                  <div key={index} className="flex items-center gap-2 rounded-lg bg-yellow-50 p-3">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <p className="text-sm text-yellow-800">{flag}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="rounded-lg border bg-muted/50 p-4 text-center text-sm text-muted-foreground">
          <p>
            This statement was generated by GigMate on {format(new Date(statement.createdAt), "PPP")} and is valid until{" "}
            {format(new Date(statement.expiresAt), "PPP")}.
          </p>
          <p className="mt-1">For verification inquiries, contact support@gigmate.demo</p>
        </div>
      </div>
    </div>
  )
}

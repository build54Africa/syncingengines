"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Download, ExternalLink, FileText, Share2, Clock, Shield } from "lucide-react"
import { format } from "date-fns"

export default function StatementPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedStatement, setGeneratedStatement] = useState<any>(null)
  const [dateRange, setDateRange] = useState({
    from: format(new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), "yyyy-MM-dd"),
    to: format(new Date(), "yyyy-MM-dd"),
  })

  const handleGenerateStatement = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch("/api/statements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
        body: JSON.stringify(dateRange),
      })

      if (response.ok) {
        const statement = await response.json()
        setGeneratedStatement(statement)
      }
    } catch (error) {
      console.error("Failed to generate statement:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleShare = async (statementId: string) => {
    try {
      const response = await fetch(`/api/statements/${statementId}/share`, {
        method: "POST",
        headers: {
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
      })

      if (response.ok) {
        const { shareUrl } = await response.json()
        navigator.clipboard.writeText(shareUrl)
        // Show toast notification
      }
    } catch (error) {
      console.error("Failed to share statement:", error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">GigMate Statement</h1>
        <p className="text-muted-foreground">
          Generate professional income statements for lenders, SACCOs, and financial institutions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Generate New Statement
            </CardTitle>
            <CardDescription>Create a comprehensive income and trust report for the selected period.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="from-date">From Date</Label>
                <Input
                  id="from-date"
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to-date">To Date</Label>
                <Input
                  id="to-date"
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                />
              </div>
            </div>

            <Button onClick={handleGenerateStatement} disabled={isGenerating} className="w-full">
              {isGenerating ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Generating Statement...
                </>
              ) : (
                <>
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Statement
                </>
              )}
            </Button>

            {generatedStatement && (
              <div className="space-y-3 rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Statement Generated</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(generatedStatement.createdAt), "PPP")}
                    </p>
                  </div>
                  <Badge variant="secondary">Ready</Badge>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={generatedStatement.pdfUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleShare(generatedStatement.id)}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Copy Share Link
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Statement Features
            </CardTitle>
            <CardDescription>What's included in your GigMate Statement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Income Summary</p>
                  <p className="text-sm text-muted-foreground">Total earnings, job count, and payment patterns</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Trust Score Analysis</p>
                  <p className="text-sm text-muted-foreground">Detailed breakdown of your credibility metrics</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Client Ratings</p>
                  <p className="text-sm text-muted-foreground">Average rating and client feedback summary</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Integrity Checks</p>
                  <p className="text-sm text-muted-foreground">Automated verification of data consistency</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">Professional Format</p>
                  <p className="text-sm text-muted-foreground">Lender-friendly PDF with official branding</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Statements</CardTitle>
          <CardDescription>Your previously generated statements and share links</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                id: "stmt_1",
                period: "Jan 2024 - Mar 2024",
                createdAt: "2024-03-15",
                status: "active",
                shareUrl: "https://gigmate.demo/lender/abc123",
                expiresAt: "2024-04-15",
              },
              {
                id: "stmt_2",
                period: "Oct 2023 - Dec 2023",
                createdAt: "2024-01-05",
                status: "expired",
                shareUrl: "https://gigmate.demo/lender/def456",
                expiresAt: "2024-02-05",
              },
            ].map((statement) => (
              <div key={statement.id} className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-1">
                  <p className="font-medium">{statement.period}</p>
                  <p className="text-sm text-muted-foreground">
                    Generated {format(new Date(statement.createdAt), "PPP")}
                  </p>
                  {statement.status === "active" && (
                    <p className="text-sm text-muted-foreground">
                      Expires {format(new Date(statement.expiresAt), "PPP")}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={statement.status === "active" ? "default" : "secondary"}>
                    {statement.status === "active" ? "Active" : "Expired"}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

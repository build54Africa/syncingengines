"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, AlertTriangle, CheckCircle, Brain, Zap } from "lucide-react"

interface PreviewStepProps {
  importBatchId: string
  mapping: Record<string, string>
  onComplete: (data: any) => void
}

interface ParsedJob {
  id: string
  title: string
  jobType: string
  amount: number
  currency: string
  date?: string
  clientName?: string
  description?: string
  location?: string
  confidence: number
  aiFlags: string[]
  isDuplicate: boolean
  selected: boolean
}

export function PreviewStep({ importBatchId, mapping, onComplete }: PreviewStepProps) {
  const [parsedJobs, setParsedJobs] = useState<ParsedJob[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    parseJobs()
  }, [importBatchId, mapping])

  const parseJobs = async () => {
    try {
      const response = await fetch("/api/imports/preview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
        body: JSON.stringify({
          importBatchId,
          mapping,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setParsedJobs(
          data.parsedJobs.map((job: any) => ({
            ...job,
            selected: !job.isDuplicate, // Auto-deselect duplicates
          })),
        )
      }
    } catch (error) {
      console.error("Failed to parse jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleJobToggle = (jobId: string, selected: boolean) => {
    setParsedJobs((prev) => prev.map((job) => (job.id === jobId ? { ...job, selected } : job)))
  }

  const handleSelectAll = (selected: boolean) => {
    setParsedJobs((prev) => prev.map((job) => ({ ...job, selected })))
  }

  const handleCommitImport = async () => {
    setProcessing(true)
    try {
      const selectedJobs = parsedJobs.filter((job) => job.selected)
      const response = await fetch("/api/imports/commit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
        body: JSON.stringify({
          importBatchId,
          selectedJobs: selectedJobs.map((job) => job.id),
        }),
      })

      if (response.ok) {
        const result = await response.json()
        onComplete({
          parsedJobs: selectedJobs,
          results: result,
        })
      }
    } catch (error) {
      console.error("Failed to commit import:", error)
    } finally {
      setProcessing(false)
    }
  }

  const selectedCount = parsedJobs.filter((job) => job.selected).length
  const duplicateCount = parsedJobs.filter((job) => job.isDuplicate).length
  const lowConfidenceCount = parsedJobs.filter((job) => job.confidence < 0.7).length

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-6 w-6 text-primary animate-pulse" />
              </div>
            </div>
            <div>
              <p className="font-medium">AI is parsing your data...</p>
              <p className="text-sm text-muted-foreground">
                Extracting job details, detecting duplicates, and analyzing confidence levels
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            AI Parsing Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{parsedJobs.length}</div>
              <p className="text-sm text-muted-foreground">Jobs Detected</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">{duplicateCount}</div>
              <p className="text-sm text-muted-foreground">Potential Duplicates</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{selectedCount}</div>
              <p className="text-sm text-muted-foreground">Selected for Import</p>
            </div>
          </div>

          {lowConfidenceCount > 0 && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                {lowConfidenceCount} jobs have low confidence scores. Please review them carefully before importing.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Jobs Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Review Parsed Jobs</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => handleSelectAll(true)}>
                Select All
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleSelectAll(false)}>
                Deselect All
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Import</TableHead>
                  <TableHead>Job Details</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>AI Confidence</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parsedJobs.map((job) => (
                  <TableRow key={job.id} className={job.isDuplicate ? "bg-muted/50" : ""}>
                    <TableCell>
                      <Checkbox
                        checked={job.selected}
                        onCheckedChange={(checked) => handleJobToggle(job.id, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{job.title}</p>
                        <p className="text-sm text-muted-foreground">{job.jobType}</p>
                        {job.description && (
                          <p className="text-xs text-muted-foreground mt-1 max-w-[200px] truncate">{job.description}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">
                        {job.currency} {job.amount.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell>{job.clientName || "—"}</TableCell>
                    <TableCell>{job.date ? new Date(job.date).toLocaleDateString() : "—"}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              job.confidence >= 0.8
                                ? "bg-success"
                                : job.confidence >= 0.6
                                  ? "bg-warning"
                                  : "bg-destructive"
                            }`}
                            style={{ width: `${job.confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium">{Math.round(job.confidence * 100)}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {job.isDuplicate && <Badge variant="destructive">Duplicate</Badge>}
                        {job.confidence < 0.7 && <Badge variant="outline">Low Confidence</Badge>}
                        {job.aiFlags.map((flag) => (
                          <Badge key={flag} variant="secondary">
                            {flag}
                          </Badge>
                        ))}
                        {!job.isDuplicate && job.confidence >= 0.7 && job.aiFlags.length === 0 && (
                          <Badge variant="default">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Ready
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCommitImport} disabled={selectedCount === 0 || processing}>
          {processing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Importing Jobs...
            </>
          ) : (
            <>
              Import {selectedCount} Jobs
              <ArrowRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

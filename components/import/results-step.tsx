"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertTriangle, Briefcase, TrendingUp } from "lucide-react"
import Link from "next/link"

interface ResultsStepProps {
  importBatchId: string
  results?: {
    createdJobs: number
    errors: any[]
  }
  onComplete: (data: any) => void
}

export function ResultsStep({ importBatchId, results }: ResultsStepProps) {
  const mockResults = results || {
    createdJobs: 8,
    errors: [],
  }

  return (
    <div className="space-y-6">
      {/* Success Summary */}
      <Card>
        <CardContent className="p-8 text-center">
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Import Successful!</h2>
              <p className="text-muted-foreground">Your jobs have been imported and are ready to use</p>
            </div>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-success">{mockResults.createdJobs}</div>
                <p className="text-sm text-muted-foreground">Jobs Created</p>
              </div>
              {mockResults.errors.length > 0 && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning">{mockResults.errors.length}</div>
                  <p className="text-sm text-muted-foreground">Errors</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Impact on Trust Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Impact on Your Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium">Job History Updated</p>
                <p className="text-sm text-muted-foreground">+{mockResults.createdJobs} jobs added to your profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10">
                <TrendingUp className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="font-medium">Trust Score Boost</p>
                <p className="text-sm text-muted-foreground">Estimated +5-8 points from job volume</p>
              </div>
            </div>
          </div>

          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              Your Trust Score will be recalculated within the next few minutes to reflect your updated job history.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Errors (if any) */}
      {mockResults.errors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              Import Warnings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockResults.errors.map((error, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-warning/5 border border-warning/20 rounded">
                  <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium">Row {error.row}</p>
                    <p className="text-muted-foreground">{error.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <div className="flex items-center gap-3">
              <Badge variant="outline">1</Badge>
              <p className="text-sm">Review your imported jobs and add any missing details</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline">2</Badge>
              <p className="text-sm">Generate rating links for completed jobs to boost your Trust Score</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline">3</Badge>
              <p className="text-sm">Create a statement to share with lenders and showcase your work history</p>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Link href="/app/jobs">
              <Button>View All Jobs</Button>
            </Link>
            <Link href="/app/dashboard">
              <Button variant="outline">Go to Dashboard</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

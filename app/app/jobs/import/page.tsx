"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileUploadStep } from "@/components/import/file-upload-step"
import { MappingStep } from "@/components/import/mapping-step"
import { PreviewStep } from "@/components/import/preview-step"
import { ResultsStep } from "@/components/import/results-step"
import { Upload, MapPin, Eye, CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

type ImportStep = "upload" | "mapping" | "preview" | "results"

interface ImportState {
  step: ImportStep
  importBatchId?: string
  sourceType?: string
  fileName?: string
  totalRows?: number
  parsedJobs?: any[]
  mapping?: Record<string, string>
  results?: {
    createdJobs: number
    errors: any[]
  }
}

const steps = [
  { id: "upload", label: "Upload File", icon: Upload },
  { id: "mapping", label: "Map Fields", icon: MapPin },
  { id: "preview", label: "Preview & Edit", icon: Eye },
  { id: "results", label: "Import Complete", icon: CheckCircle },
]

export default function ImportJobsPage() {
  const searchParams = useSearchParams()
  const importType = searchParams.get("type") || "whatsapp"

  const [importState, setImportState] = useState<ImportState>({
    step: "upload",
  })

  const currentStepIndex = steps.findIndex((step) => step.id === importState.step)
  const progress = ((currentStepIndex + 1) / steps.length) * 100

  const handleStepComplete = (stepData: any) => {
    switch (importState.step) {
      case "upload":
        setImportState({
          ...importState,
          step: "mapping",
          importBatchId: stepData.importBatchId,
          sourceType: stepData.sourceType,
          fileName: stepData.fileName,
          totalRows: stepData.totalRows,
        })
        break
      case "mapping":
        setImportState({
          ...importState,
          step: "preview",
          mapping: stepData.mapping,
        })
        break
      case "preview":
        setImportState({
          ...importState,
          step: "results",
          parsedJobs: stepData.parsedJobs,
        })
        break
    }
  }

  const handleImportComplete = (results: any) => {
    setImportState({
      ...importState,
      results,
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/app/jobs">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Import Jobs</h1>
          <p className="text-muted-foreground">Import your job history from messages and files</p>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Import Progress</h3>
              <Badge variant="outline">{Math.round(progress)}% Complete</Badge>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between">
              {steps.map((step, index) => {
                const StepIcon = step.icon
                const isActive = step.id === importState.step
                const isCompleted = index < currentStepIndex
                const isUpcoming = index > currentStepIndex

                return (
                  <div key={step.id} className="flex flex-col items-center gap-2">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                        isCompleted
                          ? "bg-primary border-primary text-primary-foreground"
                          : isActive
                            ? "border-primary text-primary"
                            : "border-muted-foreground/30 text-muted-foreground"
                      }`}
                    >
                      <StepIcon className="h-4 w-4" />
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        isActive ? "text-primary" : isUpcoming ? "text-muted-foreground" : "text-foreground"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Import Type Info */}
      <Alert>
        <AlertDescription>
          Importing from <strong>{importType}</strong> format. Our AI will automatically detect job details, amounts,
          dates, and client information from your data.
        </AlertDescription>
      </Alert>

      {/* Step Content */}
      <div className="space-y-6">
        {importState.step === "upload" && <FileUploadStep importType={importType} onComplete={handleStepComplete} />}
        {importState.step === "mapping" && (
          <MappingStep
            importBatchId={importState.importBatchId!}
            sourceType={importState.sourceType!}
            onComplete={handleStepComplete}
          />
        )}
        {importState.step === "preview" && (
          <PreviewStep
            importBatchId={importState.importBatchId!}
            mapping={importState.mapping!}
            onComplete={handleStepComplete}
          />
        )}
        {importState.step === "results" && (
          <ResultsStep
            importBatchId={importState.importBatchId!}
            results={importState.results}
            onComplete={handleImportComplete}
          />
        )}
      </div>
    </div>
  )
}

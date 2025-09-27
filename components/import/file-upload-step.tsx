"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useDropzone } from "react-dropzone"
import { Upload, FileText, AlertCircle, CheckCircle } from "lucide-react"

interface FileUploadStepProps {
  importType: string
  onComplete: (data: any) => void
}

export function FileUploadStep({ importType, onComplete }: FileUploadStepProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return

      const file = acceptedFiles[0]
      setUploading(true)
      setUploadError(null)

      try {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("source", importType)

        const response = await fetch("/api/imports/upload", {
          method: "POST",
          body: formData,
          headers: {
            "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
          },
        })

        if (!response.ok) {
          throw new Error("Upload failed")
        }

        const result = await response.json()
        onComplete({
          importBatchId: result.importBatchId,
          sourceType: importType,
          fileName: file.name,
          totalRows: result.sampleRows?.length || 0,
        })
      } catch (error) {
        setUploadError("Failed to upload file. Please try again.")
        console.error("Upload error:", error)
      } finally {
        setUploading(false)
      }
    },
    [importType, onComplete],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: getAcceptedFileTypes(),
    maxFiles: 1,
    disabled: uploading,
  })

  function getAcceptedFileTypes() {
    switch (importType) {
      case "whatsapp":
        return { "text/plain": [".txt"] }
      case "csv":
        return { "text/csv": [".csv"], "application/vnd.ms-excel": [".csv"] }
      case "json":
        return { "application/json": [".json"] }
      default:
        return {}
    }
  }

  function getFileTypeDescription() {
    switch (importType) {
      case "whatsapp":
        return "WhatsApp chat export (.txt)"
      case "csv":
        return "CSV spreadsheet file (.csv)"
      case "json":
        return "JSON data file (.json)"
      default:
        return "Supported file"
    }
  }

  function getInstructions() {
    switch (importType) {
      case "whatsapp":
        return [
          "Open WhatsApp and go to the chat with your client",
          "Tap the three dots menu → More → Export chat",
          "Choose 'Without Media' and save the .txt file",
          "Upload the exported file here",
        ]
      case "csv":
        return [
          "Prepare a CSV file with your job data",
          "Include columns like: Date, Job Type, Amount, Client, Description",
          "Save your spreadsheet as a .csv file",
          "Upload the CSV file here",
        ]
      case "json":
        return [
          "Prepare a JSON file with your job data",
          "Structure should include job details, amounts, and dates",
          "Ensure the JSON is properly formatted",
          "Upload the JSON file here",
        ]
      default:
        return []
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Your {getFileTypeDescription()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Instructions */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">How to prepare your file:</h4>
            <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
              {getInstructions().map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>

          {/* Upload Area */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-primary bg-primary/5"
                : uploading
                  ? "border-muted-foreground/30 bg-muted/20"
                  : "border-muted-foreground/30 hover:border-primary hover:bg-primary/5"
            }`}
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="text-muted-foreground">Uploading and analyzing your file...</p>
                </>
              ) : (
                <>
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Upload className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <p className="text-lg font-medium">
                      {isDragActive ? "Drop your file here" : "Drag & drop your file here"}
                    </p>
                    <p className="text-muted-foreground">or click to browse and select a file</p>
                  </div>
                  <Button variant="outline" disabled={uploading}>
                    <FileText className="h-4 w-4 mr-2" />
                    Choose File
                  </Button>
                </>
              )}
            </div>
          </div>

          {uploadError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{uploadError}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Sample Data Preview */}
      <Card>
        <CardHeader>
          <CardTitle>What to expect</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-success mt-0.5" />
              <div>
                <p className="font-medium">AI-Powered Parsing</p>
                <p className="text-sm text-muted-foreground">
                  Our system will automatically detect job types, amounts, dates, and client information
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-success mt-0.5" />
              <div>
                <p className="font-medium">Smart Deduplication</p>
                <p className="text-sm text-muted-foreground">
                  We'll identify and help you handle duplicate entries automatically
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-success mt-0.5" />
              <div>
                <p className="font-medium">Review Before Import</p>
                <p className="text-sm text-muted-foreground">
                  You'll be able to review and edit all detected information before final import
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

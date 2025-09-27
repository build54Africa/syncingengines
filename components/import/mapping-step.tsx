"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowRight, Info } from "lucide-react"

interface MappingStepProps {
  importBatchId: string
  sourceType: string
  onComplete: (data: any) => void
}

interface SampleData {
  headers: string[]
  rows: string[][]
}

const requiredFields = [
  { key: "jobType", label: "Job Type", required: true },
  { key: "amount", label: "Amount", required: true },
  { key: "date", label: "Date", required: false },
  { key: "clientName", label: "Client Name", required: false },
  { key: "description", label: "Description", required: false },
  { key: "location", label: "Location", required: false },
]

export function MappingStep({ importBatchId, sourceType, onComplete }: MappingStepProps) {
  const [sampleData, setSampleData] = useState<SampleData | null>(null)
  const [mapping, setMapping] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSampleData()
  }, [importBatchId])

  const loadSampleData = async () => {
    try {
      const response = await fetch(`/api/imports/${importBatchId}/sample`, {
        headers: {
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
      })

      if (response.ok) {
        const data = await response.json()
        setSampleData(data)

        // Auto-detect mappings based on column names
        const autoMapping: Record<string, string> = {}
        data.headers.forEach((header: string, index: number) => {
          const lowerHeader = header.toLowerCase()
          if (lowerHeader.includes("job") || lowerHeader.includes("type")) {
            autoMapping.jobType = `column_${index}`
          } else if (lowerHeader.includes("amount") || lowerHeader.includes("price") || lowerHeader.includes("cost")) {
            autoMapping.amount = `column_${index}`
          } else if (lowerHeader.includes("date") || lowerHeader.includes("time")) {
            autoMapping.date = `column_${index}`
          } else if (lowerHeader.includes("client") || lowerHeader.includes("customer")) {
            autoMapping.clientName = `column_${index}`
          } else if (lowerHeader.includes("description") || lowerHeader.includes("note")) {
            autoMapping.description = `column_${index}`
          } else if (lowerHeader.includes("location") || lowerHeader.includes("place")) {
            autoMapping.location = `column_${index}`
          }
        })
        setMapping(autoMapping)
      }
    } catch (error) {
      console.error("Failed to load sample data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleMappingChange = (field: string, column: string) => {
    setMapping((prev) => ({
      ...prev,
      [field]: column,
    }))
  }

  const handleContinue = () => {
    onComplete({ mapping })
  }

  const canContinue = requiredFields.filter((field) => field.required).every((field) => mapping[field.key])

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Analyzing your file...</p>
        </CardContent>
      </Card>
    )
  }

  if (!sampleData) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Failed to load sample data. Please try uploading again.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Map Your Data Fields</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Map the columns from your file to the corresponding job fields. Required fields must be mapped to
              continue.
            </AlertDescription>
          </Alert>

          <div className="grid gap-4 md:grid-cols-2">
            {requiredFields.map((field) => (
              <div key={field.key} className="space-y-2">
                <Label className="flex items-center gap-2">
                  {field.label}
                  {field.required && <Badge variant="destructive">Required</Badge>}
                </Label>
                <Select
                  value={mapping[field.key] || "none"}
                  onValueChange={(value) => handleMappingChange(field.key, value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select column" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">-- Skip this field --</SelectItem>
                    {sampleData.headers.map((header, index) => (
                      <SelectItem key={index} value={`column_${index}`}>
                        {header} (Column {index + 1})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sample Data Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Sample Data Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {sampleData.headers.map((header, index) => (
                    <TableHead key={index} className="min-w-[120px]">
                      {header}
                      <div className="text-xs text-muted-foreground mt-1">Column {index + 1}</div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.rows.slice(0, 3).map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <TableCell key={cellIndex} className="max-w-[200px] truncate">
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {sampleData.rows.length > 3 && (
            <p className="text-sm text-muted-foreground mt-2">
              Showing 3 of {sampleData.rows.length} rows. All data will be processed during import.
            </p>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleContinue} disabled={!canContinue}>
          Continue to Preview
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}

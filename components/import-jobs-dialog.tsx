"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, MessageSquare, Database, CheckCircle } from "lucide-react"

interface ImportJobsDialogProps {
  children: React.ReactNode
}

export function ImportJobsDialog({ children }: ImportJobsDialogProps) {
  const [open, setOpen] = useState(false)

  const importOptions = [
    {
      id: "whatsapp",
      title: "WhatsApp Export",
      description: "Import jobs from WhatsApp chat exports",
      icon: MessageSquare,
      format: ".txt",
      example: "WhatsApp Chat with Client.txt",
    },
    {
      id: "csv",
      title: "CSV File",
      description: "Import from spreadsheet or CSV file",
      icon: FileText,
      format: ".csv",
      example: "jobs_export.csv",
    },
    {
      id: "json",
      title: "JSON Data",
      description: "Import from JSON format",
      icon: Database,
      format: ".json",
      example: "jobs_data.json",
    },
  ]

  const handleImportType = (type: string) => {
    // In real app, this would navigate to the import wizard
    console.log("Starting import for type:", type)
    setOpen(false)
    // Navigate to /app/jobs/import?type=whatsapp
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Import Jobs from Messages</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Import your job history from various sources. Our AI will help parse and organize your data.
          </p>

          <div className="grid gap-4">
            {importOptions.map((option) => {
              const Icon = option.icon
              return (
                <Card key={option.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{option.title}</h3>
                          <Badge variant="outline">{option.format}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{option.description}</p>
                        <p className="text-xs text-muted-foreground">Example: {option.example}</p>
                      </div>
                      <Button onClick={() => handleImportType(option.id)}>
                        <Upload className="h-4 w-4 mr-2" />
                        Import
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-success mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-medium">AI-Powered Import</h4>
                <p className="text-sm text-muted-foreground">
                  Our system will automatically detect job details, amounts, dates, and client information from your
                  messages. You'll be able to review and edit everything before importing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

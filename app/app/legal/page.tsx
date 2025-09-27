"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Scale, FileText, Users, AlertCircle, Phone, MapPin, Clock, Star, Plus, Download } from "lucide-react"

export default function LegalPage() {
  const [selectedRegion, setSelectedRegion] = useState("")
  const [selectedTopic, setSelectedTopic] = useState("")
  const [isSubmittingCase, setIsSubmittingCase] = useState(false)
  const [newCase, setNewCase] = useState({
    type: "",
    description: "",
    urgency: "medium",
  })

  const legalTemplates = [
    {
      id: "contract_template",
      title: "Service Contract Template",
      description: "Standard contract for plumbing, electrical, and repair services",
      category: "Contracts",
      downloadUrl: "/templates/service-contract.pdf",
    },
    {
      id: "payment_demand",
      title: "Payment Demand Letter",
      description: "Template for requesting overdue payments from clients",
      category: "Payments",
      downloadUrl: "/templates/payment-demand.pdf",
    },
    {
      id: "incident_report",
      title: "Workplace Incident Report",
      description: "Document workplace accidents and safety incidents",
      category: "Safety",
      downloadUrl: "/templates/incident-report.pdf",
    },
  ]

  const legalDirectory = [
    {
      id: "lawyer_1",
      name: "Advocate Sarah Mwangi",
      specialties: ["Employment Law", "Contract Disputes", "Personal Injury"],
      location: "Nairobi CBD",
      phone: "+254 700 123 456",
      email: "s.mwangi@legalaid.co.ke",
      rating: 4.8,
      consultationFee: "KES 3,000",
      languages: ["English", "Swahili"],
      verified: true,
    },
    {
      id: "lawyer_2",
      name: "Advocate John Kiprotich",
      specialties: ["Labour Law", "Business Registration", "Debt Recovery"],
      location: "Westlands, Nairobi",
      phone: "+254 722 987 654",
      email: "j.kiprotich@lawfirm.co.ke",
      rating: 4.6,
      consultationFee: "KES 2,500",
      languages: ["English", "Swahili", "Kalenjin"],
      verified: true,
    },
  ]

  const myCases = [
    {
      id: "case_1",
      type: "Non-payment",
      title: "Client refusing to pay for completed plumbing work",
      description: "Completed bathroom renovation but client claims work is unsatisfactory and refuses payment.",
      status: "open",
      priority: "high",
      createdAt: "2024-03-10",
      aiTriage: {
        category: "contract_dispute",
        severity: "medium",
        recommendations: [
          "Document all completed work with photos",
          "Send formal payment demand letter",
          "Consider small claims court if amount is under KES 1M",
        ],
        estimatedResolution: "2-4 weeks",
        suggestedActions: ["Send demand letter", "Gather evidence", "Consult lawyer"],
      },
      referrals: ["lawyer_1", "lawyer_2"],
    },
  ]

  const handleSubmitCase = async () => {
    setIsSubmittingCase(true)
    try {
      const response = await fetch("/api/legal/cases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
        body: JSON.stringify(newCase),
      })

      if (response.ok) {
        // Reset form and show success
        setNewCase({ type: "", description: "", urgency: "medium" })
      }
    } catch (error) {
      console.error("Failed to submit case:", error)
    } finally {
      setIsSubmittingCase(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Legal Help Centre</h1>
        <p className="text-muted-foreground">
          Access legal resources, templates, and professional referrals for your gig work.
        </p>
      </div>

      <div className="rounded-lg border bg-yellow-50 p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 text-yellow-600" />
          <div className="space-y-1">
            <p className="font-medium text-yellow-800">Legal Disclaimer</p>
            <p className="text-sm text-yellow-700">
              This service provides general legal information and referrals only. It does not constitute legal advice.
              Always consult with a qualified lawyer for specific legal matters.
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="resources" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="directory">Find Lawyer</TabsTrigger>
          <TabsTrigger value="cases">My Cases</TabsTrigger>
          <TabsTrigger value="help">Get Help</TabsTrigger>
        </TabsList>

        <TabsContent value="resources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Legal Templates
              </CardTitle>
              <CardDescription>Download free legal document templates for common situations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {legalTemplates.map((template) => (
                  <Card key={template.id} className="border-2">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <Badge variant="secondary">{template.category}</Badge>
                      </div>
                      <CardTitle className="text-lg">{template.title}</CardTitle>
                      <CardDescription className="text-sm">{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <Button size="sm" className="w-full" asChild>
                        <a href={template.downloadUrl} download>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Common Legal Issues</CardTitle>
              <CardDescription>Quick guides for frequent legal challenges faced by gig workers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: "Client Won't Pay",
                    description: "Steps to recover payment for completed work",
                    steps: [
                      "Document the work",
                      "Send payment reminder",
                      "Issue formal demand",
                      "Consider legal action",
                    ],
                  },
                  {
                    title: "Workplace Accident",
                    description: "What to do if you're injured while working",
                    steps: [
                      "Seek medical attention",
                      "Document the incident",
                      "Report to authorities",
                      "Consult a lawyer",
                    ],
                  },
                  {
                    title: "Contract Disputes",
                    description: "Resolving disagreements about work scope or terms",
                    steps: ["Review the contract", "Communicate in writing", "Seek mediation", "Legal consultation"],
                  },
                ].map((guide, index) => (
                  <div key={index} className="rounded-lg border p-4">
                    <h4 className="font-medium">{guide.title}</h4>
                    <p className="text-sm text-muted-foreground">{guide.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {guide.steps.map((step, stepIndex) => (
                        <Badge key={stepIndex} variant="outline" className="text-xs">
                          {stepIndex + 1}. {step}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="directory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Legal Directory
              </CardTitle>
              <CardDescription>Find qualified lawyers who understand gig worker issues</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="region">Region</Label>
                  <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nairobi">Nairobi</SelectItem>
                      <SelectItem value="mombasa">Mombasa</SelectItem>
                      <SelectItem value="kisumu">Kisumu</SelectItem>
                      <SelectItem value="nakuru">Nakuru</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialty">Legal Area</Label>
                  <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="employment">Employment Law</SelectItem>
                      <SelectItem value="contracts">Contract Disputes</SelectItem>
                      <SelectItem value="injury">Personal Injury</SelectItem>
                      <SelectItem value="debt">Debt Recovery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {legalDirectory.map((lawyer) => (
                  <Card key={lawyer.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{lawyer.name}</h4>
                            {lawyer.verified && <Badge variant="secondary">Verified</Badge>}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {lawyer.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              {lawyer.rating}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {lawyer.specialties.map((specialty) => (
                              <Badge key={specialty} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Phone className="h-4 w-4" />
                              {lawyer.phone}
                            </div>
                            <span className="font-medium">{lawyer.consultationFee}</span>
                          </div>
                        </div>
                        <Button size="sm">Contact</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cases" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-5 w-5" />
                My Legal Cases
              </CardTitle>
              <CardDescription>Track your legal matters and get AI-powered guidance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myCases.map((legalCase) => (
                  <Card key={legalCase.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{legalCase.title}</h4>
                              <Badge variant={legalCase.priority === "high" ? "destructive" : "secondary"}>
                                {legalCase.priority}
                              </Badge>
                              <Badge variant="outline">{legalCase.status}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{legalCase.description}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              Created {legalCase.createdAt}
                            </div>
                          </div>
                        </div>

                        {legalCase.aiTriage && (
                          <div className="rounded-lg bg-blue-50 p-3">
                            <h5 className="font-medium text-blue-900">AI Legal Triage</h5>
                            <div className="mt-2 space-y-2 text-sm text-blue-800">
                              <p>
                                <strong>Category:</strong> {legalCase.aiTriage.category.replace("_", " ")}
                              </p>
                              <p>
                                <strong>Estimated Resolution:</strong> {legalCase.aiTriage.estimatedResolution}
                              </p>
                              <div>
                                <strong>Recommendations:</strong>
                                <ul className="mt-1 list-inside list-disc space-y-1">
                                  {legalCase.aiTriage.recommendations.map((rec, index) => (
                                    <li key={index}>{rec}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            {legalCase.aiTriage?.suggestedActions.map((action) => (
                              <Button key={action} size="sm" variant="outline">
                                {action}
                              </Button>
                            ))}
                          </div>
                          <Button size="sm">View Details</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="help" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Get Legal Help
              </CardTitle>
              <CardDescription>Describe your legal issue and get AI-powered guidance and referrals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="case-type">Issue Type</Label>
                  <Select value={newCase.type} onValueChange={(value) => setNewCase({ ...newCase, type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select issue type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="non_payment">Client won't pay</SelectItem>
                      <SelectItem value="contract_dispute">Contract disagreement</SelectItem>
                      <SelectItem value="workplace_injury">Workplace injury</SelectItem>
                      <SelectItem value="harassment">Harassment or discrimination</SelectItem>
                      <SelectItem value="licensing">Licensing issues</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Describe Your Situation</Label>
                  <Textarea
                    id="description"
                    placeholder="Please provide details about your legal issue, including dates, amounts, and any relevant circumstances..."
                    value={newCase.description}
                    onChange={(e) => setNewCase({ ...newCase, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select value={newCase.urgency} onValueChange={(value) => setNewCase({ ...newCase, urgency: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Can wait a few weeks</SelectItem>
                      <SelectItem value="medium">Medium - Need help within a week</SelectItem>
                      <SelectItem value="high">High - Urgent, need immediate help</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleSubmitCase} disabled={isSubmittingCase || !newCase.type || !newCase.description}>
                  {isSubmittingCase ? "Submitting..." : "Submit for AI Triage"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

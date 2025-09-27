"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { User, Camera, Shield, FileText, Download, Trash2, Upload } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Musa Ochieng",
    phone: "+254 712 345 678",
    email: "musa.ochieng@example.com",
    trade: "Plumber",
    location: "Nairobi, Kenya",
    languages: ["English", "Swahili"],
    bio: "Experienced plumber with 8+ years in residential and commercial plumbing. Specializing in installations, repairs, and emergency services.",
    idNumber: "12345678",
    kraPin: "A123456789Z",
  })

  const badges = [
    { id: "id_verified", name: "ID Verified", status: "approved", verifiedAt: "2024-02-15" },
    { id: "trade_cert", name: "Trade Certified", status: "pending", submittedAt: "2024-03-10" },
    { id: "background_check", name: "Background Check", status: "not_started" },
  ]

  const documents = [
    { id: "national_id", name: "National ID", type: "identification", uploadedAt: "2024-02-15", status: "verified" },
    {
      id: "trade_cert",
      name: "Plumbing Certificate",
      type: "certification",
      uploadedAt: "2024-03-10",
      status: "pending",
    },
  ]

  const handleSaveProfile = () => {
    // Mock save profile
    setIsEditing(false)
    console.log("Profile saved:", profile)
  }

  const handleResetDemoData = async () => {
    try {
      const response = await fetch("/api/demo/reset", {
        method: "POST",
        headers: {
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
      })

      if (response.ok) {
        // Reload the page to show fresh data
        window.location.reload()
      }
    } catch (error) {
      console.error("Failed to reset demo data:", error)
    }
  }

  const handleExportData = async () => {
    try {
      const response = await fetch("/api/profile/export", {
        method: "GET",
        headers: {
          "x-demo-user-id": localStorage.getItem("demo_user_id") || "",
        },
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "gigmate-data-export.json"
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error("Failed to export data:", error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and verification status</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Personal Information
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => (isEditing ? handleSaveProfile() : setIsEditing(true))}
                >
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/professional-worker.png" />
                  <AvatarFallback>MO</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">
                    <Camera className="mr-2 h-4 w-4" />
                    Change Photo
                  </Button>
                  <p className="text-sm text-muted-foreground">JPG, PNG up to 2MB</p>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trade">Primary Trade</Label>
                  <Select
                    value={profile.trade}
                    onValueChange={(value) => setProfile({ ...profile, trade: value })}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Plumber">Plumber</SelectItem>
                      <SelectItem value="Electrician">Electrician</SelectItem>
                      <SelectItem value="Carpenter">Carpenter</SelectItem>
                      <SelectItem value="Painter">Painter</SelectItem>
                      <SelectItem value="Cleaner">Cleaner</SelectItem>
                      <SelectItem value="Mechanic">Mechanic</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="id-number">ID Number</Label>
                  <Input
                    id="id-number"
                    value={profile.idNumber}
                    onChange={(e) => setProfile({ ...profile, idNumber: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Documents
              </CardTitle>
              <CardDescription>Upload and manage your verification documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="space-y-1">
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.status === "verified" ? "default" : "secondary"}>{doc.status}</Badge>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full bg-transparent">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload New Document
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Verification Badges
              </CardTitle>
              <CardDescription>Build trust with verified credentials</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {badges.map((badge) => (
                  <div key={badge.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{badge.name}</p>
                      {badge.status === "approved" && badge.verifiedAt && (
                        <p className="text-xs text-muted-foreground">
                          Verified {new Date(badge.verifiedAt).toLocaleDateString()}
                        </p>
                      )}
                      {badge.status === "pending" && badge.submittedAt && (
                        <p className="text-xs text-muted-foreground">
                          Submitted {new Date(badge.submittedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <Badge
                      variant={
                        badge.status === "approved" ? "default" : badge.status === "pending" ? "secondary" : "outline"
                      }
                    >
                      {badge.status === "not_started" ? "Start" : badge.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>Export or reset your demo data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full bg-transparent" onClick={handleExportData}>
                <Download className="mr-2 h-4 w-4" />
                Export My Data
              </Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={handleResetDemoData}>
                <Trash2 className="mr-2 h-4 w-4" />
                Reset Demo Data
              </Button>
              <p className="text-xs text-muted-foreground">
                Export includes jobs, ratings, statements, and profile data in JSON format.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

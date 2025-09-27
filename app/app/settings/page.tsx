"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Globe, Bell, Shield, Trash2, Download } from "lucide-react"

export default function SettingsPage() {
  const [language, setLanguage] = useState("en")
  const [notifications, setNotifications] = useState({
    jobReminders: true,
    ratingRequests: true,
    paymentAlerts: true,
    legalUpdates: false,
  })

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage)
    // In real app, this would update the UI language
    console.log("Language changed to:", newLanguage)
  }

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications({ ...notifications, [key]: value })
    console.log("Notification setting changed:", key, value)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your app preferences and account settings</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Language & Region
              </CardTitle>
              <CardDescription>Choose your preferred language and regional settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Display Language</Label>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="sw">Kiswahili</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Default Currency</Label>
                <Select defaultValue="KES">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="KES">Kenyan Shilling (KES)</SelectItem>
                    <SelectItem value="USD">US Dollar (USD)</SelectItem>
                    <SelectItem value="EUR">Euro (EUR)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select defaultValue="EAT">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="EAT">East Africa Time (EAT)</SelectItem>
                    <SelectItem value="UTC">UTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Control what notifications you receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="job-reminders">Job Reminders</Label>
                  <p className="text-sm text-muted-foreground">Get reminded about upcoming jobs</p>
                </div>
                <Switch
                  id="job-reminders"
                  checked={notifications.jobReminders}
                  onCheckedChange={(checked) => handleNotificationChange("jobReminders", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="rating-requests">Rating Requests</Label>
                  <p className="text-sm text-muted-foreground">Reminders to request client ratings</p>
                </div>
                <Switch
                  id="rating-requests"
                  checked={notifications.ratingRequests}
                  onCheckedChange={(checked) => handleNotificationChange("ratingRequests", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="payment-alerts">Payment Alerts</Label>
                  <p className="text-sm text-muted-foreground">Notifications about overdue payments</p>
                </div>
                <Switch
                  id="payment-alerts"
                  checked={notifications.paymentAlerts}
                  onCheckedChange={(checked) => handleNotificationChange("paymentAlerts", checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="legal-updates">Legal Updates</Label>
                  <p className="text-sm text-muted-foreground">Updates about legal cases and resources</p>
                </div>
                <Switch
                  id="legal-updates"
                  checked={notifications.legalUpdates}
                  onCheckedChange={(checked) => handleNotificationChange("legalUpdates", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </CardTitle>
              <CardDescription>Manage your data and privacy preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Profile Visibility</Label>
                    <p className="text-sm text-muted-foreground">Who can see your profile information</p>
                  </div>
                  <Select defaultValue="clients">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="clients">Clients Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Data Sharing</Label>
                    <p className="text-sm text-muted-foreground">Allow anonymous usage analytics</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Location Tracking</Label>
                    <p className="text-sm text-muted-foreground">Help improve job matching</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Demo Data Management</CardTitle>
              <CardDescription>Manage your demo account data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Export Demo Data
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Trash2 className="mr-2 h-4 w-4" />
                Reset Demo Data
              </Button>
              <p className="text-xs text-muted-foreground">
                Demo data resets will restore your account to the initial demo state with sample jobs and ratings.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About GigMate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Version</span>
                <span>1.0.0 (Demo)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Build</span>
                <span>2024.03.16</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Environment</span>
                <span>Demo Mode</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

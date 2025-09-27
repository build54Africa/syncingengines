"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Star, TrendingUp, AlertTriangle, MessageSquare, Share2, Copy } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Mock ratings data
const mockRatings = [
  {
    id: "1",
    jobTitle: "Airport pickup",
    stars: 5,
    reviewText: "Excellent service, very professional and on time!",
    clientName: "John K.",
    date: "2024-01-15",
    jobAmount: 1500,
  },
  {
    id: "2",
    jobTitle: "Hospital emergency",
    stars: 4,
    reviewText: "Good service, arrived quickly when needed.",
    clientName: "Mary N.",
    date: "2024-01-12",
    jobAmount: 800,
  },
  {
    id: "3",
    jobTitle: "Shopping trip",
    stars: 5,
    reviewText: "Very helpful and patient driver. Highly recommend!",
    clientName: "Peter M.",
    date: "2024-01-10",
    jobAmount: 600,
  },
  {
    id: "4",
    jobTitle: "Document delivery",
    stars: 4,
    reviewText: "Delivered on time, good communication.",
    clientName: "Legal Associates",
    date: "2024-01-08",
    jobAmount: 400,
  },
  {
    id: "5",
    jobTitle: "Wedding transport",
    stars: 5,
    reviewText: "Made our special day even better with excellent service!",
    clientName: "David K.",
    date: "2024-01-05",
    jobAmount: 2000,
  },
]

const ratingDistribution = [
  { stars: 5, count: 15, percentage: 60 },
  { stars: 4, count: 7, percentage: 28 },
  { stars: 3, count: 2, percentage: 8 },
  { stars: 2, count: 1, percentage: 4 },
  { stars: 1, count: 0, percentage: 0 },
]

const monthlyRatings = [
  { month: "Oct", avgRating: 4.2, count: 8 },
  { month: "Nov", avgRating: 4.5, count: 11 },
  { month: "Dec", avgRating: 4.6, count: 12 },
]

const COLORS = ["#22c55e", "#84cc16", "#eab308", "#f97316", "#ef4444"]

export default function RatingsPage() {
  const [selectedRating, setSelectedRating] = useState<any>(null)

  const totalRatings = ratingDistribution.reduce((sum, item) => sum + item.count, 0)
  const averageRating = ratingDistribution.reduce((sum, item) => sum + item.stars * item.count, 0) / totalRatings
  const fiveStarPercentage = ratingDistribution.find((item) => item.stars === 5)?.percentage || 0

  const handleGenerateRatingLink = (jobId: string) => {
    // In real app, this would call API to generate rating link
    const mockLink = `https://gigmate.co.ke/rate/${jobId}_${Date.now()}`
    navigator.clipboard.writeText(mockLink)
    // Show toast notification
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Ratings & Reviews</h1>
          <p className="text-muted-foreground">Track your client feedback and build your reputation</p>
        </div>
        <Button>
          <Share2 className="h-4 w-4 mr-2" />
          Share Rating Profile
        </Button>
      </div>

      {/* Rating Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageRating.toFixed(1)}</div>
            <div className="flex items-center mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.floor(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRatings}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +3 this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">5-Star Rate</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fiveStarPercentage}%</div>
            <Progress value={fiveStarPercentage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">Clients who rate after job</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {ratingDistribution.map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm font-medium">{item.stars}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                  <div className="text-sm text-muted-foreground w-12 text-right">{item.count}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyRatings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 5]} />
                <Tooltip formatter={(value) => [value.toFixed(1), "Avg Rating"]} />
                <Bar dataKey="avgRating" fill="hsl(var(--chart-1))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Rating Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <Alert>
              <TrendingUp className="h-4 w-4" />
              <AlertDescription>
                <strong>Great performance!</strong> Your 5-star rate of {fiveStarPercentage}% is above the platform
                average of 45%.
              </AlertDescription>
            </Alert>
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Opportunity:</strong> 15% of your jobs don't have ratings yet. Generate rating links to boost
                your Trust Score.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reviews */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRatings.map((rating) => (
              <div key={rating.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{rating.jobTitle}</h4>
                      <Badge variant="outline">KES {rating.jobAmount.toLocaleString()}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= rating.stars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        by {rating.clientName} • {new Date(rating.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleGenerateRatingLink(rating.id)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">{rating.reviewText}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

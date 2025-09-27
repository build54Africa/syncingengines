"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getCurrentDemoUser } from "@/lib/demo"
import { TrendingUp, Briefcase, Star, Clock, DollarSign, Target, CheckCircle } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

// Mock data - in real app this would come from API
const mockMetrics = {
  thisMonth: {
    jobs: 12,
    income: 18500,
    avgRating: 4.6,
    onTimeRate: 92,
  },
  trustScore: 78,
  recentJobs: [
    {
      id: "1",
      title: "Airport pickup",
      amount: 1500,
      status: "completed",
      completedAt: "2 days ago",
      rating: 5,
    },
    {
      id: "2",
      title: "Hospital emergency",
      amount: 800,
      status: "completed",
      completedAt: "5 days ago",
      rating: 4,
    },
    {
      id: "3",
      title: "Shopping trip",
      amount: 600,
      status: "completed",
      completedAt: "1 week ago",
      rating: 5,
    },
  ],
  incomeChart: [
    { month: "Oct", income: 15200 },
    { month: "Nov", income: 17800 },
    { month: "Dec", income: 18500 },
  ],
  jobsChart: [
    { month: "Oct", jobs: 8 },
    { month: "Nov", jobs: 11 },
    { month: "Dec", jobs: 12 },
  ],
}

export default function DashboardPage() {
  const [metrics, setMetrics] = useState(mockMetrics)
  const currentUser = getCurrentDemoUser()

  const trustScoreColor =
    metrics.trustScore >= 80 ? "text-success" : metrics.trustScore >= 60 ? "text-warning" : "text-destructive"

  const trustScoreLabel =
    metrics.trustScore >= 80 ? "Excellent" : metrics.trustScore >= 60 ? "Good" : "Needs Improvement"

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {currentUser?.name}! Here's your performance overview.</p>
        </div>
        <Button>
          <Briefcase className="h-4 w-4 mr-2" />
          Add New Job
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jobs This Month</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.thisMonth.jobs}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Income This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES {metrics.thisMonth.income.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +4% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.thisMonth.avgRating}</div>
            <div className="flex items-center mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-3 w-3 ${
                    star <= Math.floor(metrics.thisMonth.avgRating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Rate</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.thisMonth.onTimeRate}%</div>
            <Progress value={metrics.thisMonth.onTimeRate} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Trust Score & Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Trust Score */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Trust Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className={`text-4xl font-bold ${trustScoreColor}`}>{metrics.trustScore}</div>
              <Badge variant="outline" className={trustScoreColor}>
                {trustScoreLabel}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Rating Score (40%)</span>
                <span className="font-medium">37/40</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Job Volume (25%)</span>
                <span className="font-medium">15/25</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>On-Time Rate (15%)</span>
                <span className="font-medium">14/15</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Verified Badges (10%)</span>
                <span className="font-medium">7/10</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Client Response (10%)</span>
                <span className="font-medium">9/10</span>
              </div>
            </div>

            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">
                Trust Score helps lenders assess your reliability.
                <Button variant="link" className="h-auto p-0 text-xs">
                  Learn more
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Income Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Income Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={metrics.incomeChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`KES ${value.toLocaleString()}`, "Income"]} />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Jobs Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Jobs Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={metrics.jobsChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="jobs" fill="hsl(var(--chart-2))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {metrics.recentJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-sm text-muted-foreground">Completed {job.completedAt}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-medium">KES {job.amount.toLocaleString()}</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{job.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button variant="outline">View All Jobs</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

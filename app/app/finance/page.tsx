"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Receipt,
  PieChart,
  Calendar,
  Target,
  AlertCircle,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
} from "recharts"

// Mock financial data
const mockFinanceData = {
  thisMonth: {
    income: 18500,
    expenses: 4200,
    net: 14300,
    jobs: 12,
  },
  lastMonth: {
    income: 17800,
    expenses: 3900,
    net: 13900,
    jobs: 11,
  },
  incomeByCategory: [
    { category: "Transport", amount: 12500, percentage: 67.6 },
    { category: "Delivery", amount: 4000, percentage: 21.6 },
    { category: "Other", amount: 2000, percentage: 10.8 },
  ],
  expensesByCategory: [
    { category: "Fuel", amount: 2500, percentage: 59.5 },
    { category: "Maintenance", amount: 800, percentage: 19.0 },
    { category: "Phone/Data", amount: 500, percentage: 11.9 },
    { category: "Other", amount: 400, percentage: 9.5 },
  ],
  monthlyTrend: [
    { month: "Sep", income: 14200, expenses: 3800, net: 10400 },
    { month: "Oct", income: 15200, expenses: 3600, net: 11600 },
    { month: "Nov", income: 17800, expenses: 3900, net: 13900 },
    { month: "Dec", income: 18500, expenses: 4200, net: 14300 },
  ],
  forecast: [
    { month: "Jan", income: 19200, expenses: 4300, net: 14900 },
    { month: "Feb", income: 20100, expenses: 4400, net: 15700 },
    { month: "Mar", income: 21000, expenses: 4500, net: 16500 },
  ],
}

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"]

export default function FinancePage() {
  const [showAddExpense, setShowAddExpense] = useState(false)
  const [expenseForm, setExpenseForm] = useState({
    category: "",
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  })

  const incomeChange =
    ((mockFinanceData.thisMonth.income - mockFinanceData.lastMonth.income) / mockFinanceData.lastMonth.income) * 100
  const expenseChange =
    ((mockFinanceData.thisMonth.expenses - mockFinanceData.lastMonth.expenses) / mockFinanceData.lastMonth.expenses) *
    100
  const netChange =
    ((mockFinanceData.thisMonth.net - mockFinanceData.lastMonth.net) / mockFinanceData.lastMonth.net) * 100

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    // In real app, this would call API to add expense
    console.log("Adding expense:", expenseForm)
    setShowAddExpense(false)
    setExpenseForm({
      category: "",
      amount: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Finance</h1>
          <p className="text-muted-foreground">Track your income, expenses, and financial health</p>
        </div>
        <Dialog open={showAddExpense} onOpenChange={setShowAddExpense}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Expense</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={expenseForm.category}
                    onValueChange={(value) => setExpenseForm({ ...expenseForm, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fuel">Fuel</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="phone">Phone/Data</SelectItem>
                      <SelectItem value="insurance">Insurance</SelectItem>
                      <SelectItem value="tools">Tools/Equipment</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (KES)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={expenseForm.amount}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={expenseForm.date}
                  onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={expenseForm.description}
                  onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                  placeholder="Optional description"
                  rows={2}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowAddExpense(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Expense</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Income This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES {mockFinanceData.thisMonth.income.toLocaleString()}</div>
            <p className={`text-xs ${incomeChange >= 0 ? "text-success" : "text-destructive"}`}>
              {incomeChange >= 0 ? (
                <TrendingUp className="h-3 w-3 inline mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 inline mr-1" />
              )}
              {Math.abs(incomeChange).toFixed(1)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expenses This Month</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES {mockFinanceData.thisMonth.expenses.toLocaleString()}</div>
            <p className={`text-xs ${expenseChange <= 0 ? "text-success" : "text-destructive"}`}>
              {expenseChange <= 0 ? (
                <TrendingDown className="h-3 w-3 inline mr-1" />
              ) : (
                <TrendingUp className="h-3 w-3 inline mr-1" />
              )}
              {Math.abs(expenseChange).toFixed(1)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Income</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KES {mockFinanceData.thisMonth.net.toLocaleString()}</div>
            <p className={`text-xs ${netChange >= 0 ? "text-success" : "text-destructive"}`}>
              {netChange >= 0 ? (
                <TrendingUp className="h-3 w-3 inline mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 inline mr-1" />
              )}
              {Math.abs(netChange).toFixed(1)}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
            <PieChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {((mockFinanceData.thisMonth.net / mockFinanceData.thisMonth.income) * 100).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">Net income / Total income</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Income vs Expenses Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockFinanceData.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`KES ${value.toLocaleString()}`, ""]} />
                <Line type="monotone" dataKey="income" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Income" />
                <Line type="monotone" dataKey="expenses" stroke="hsl(var(--chart-4))" strokeWidth={2} name="Expenses" />
                <Line type="monotone" dataKey="net" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Net Income" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Income Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Income by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockFinanceData.incomeByCategory.map((item, index) => (
                <div key={item.category} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="font-medium">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">KES {item.amount.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{item.percentage.toFixed(1)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Income Forecast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              This forecast is based on your recent performance trends and is for planning purposes only.
            </AlertDescription>
          </Alert>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockFinanceData.forecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`KES ${value.toLocaleString()}`, ""]} />
              <Bar dataKey="income" fill="hsl(var(--chart-1))" opacity={0.7} name="Projected Income" />
              <Bar dataKey="net" fill="hsl(var(--chart-2))" opacity={0.7} name="Projected Net" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Expense Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Expense Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              {mockFinanceData.expensesByCategory.map((item, index) => (
                <div key={item.category} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="font-medium">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">KES {item.amount.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">{item.percentage.toFixed(1)}%</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <RechartsPieChart>
                  <Pie
                    data={mockFinanceData.expensesByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="amount"
                  >
                    {mockFinanceData.expensesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`KES ${value.toLocaleString()}`, "Amount"]} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

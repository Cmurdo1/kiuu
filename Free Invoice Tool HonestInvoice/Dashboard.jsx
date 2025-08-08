import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  DollarSign, 
  FileText, 
  Users, 
  Clock,
  TrendingUp,
  TrendingDown,
  Plus,
  Eye,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const Dashboard = () => {
  // Mock data - in a real app, this would come from your state/API
  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,345',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Total Invoices',
      value: '24',
      change: '+3',
      trend: 'up',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      title: 'Active Clients',
      value: '8',
      change: '+2',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      title: 'Pending Payments',
      value: '$2,450',
      change: '-5.2%',
      trend: 'down',
      icon: Clock,
      color: 'text-orange-600'
    }
  ]

  const recentInvoices = [
    {
      id: 'INV-001',
      client: 'Acme Corp',
      amount: '$1,200',
      status: 'paid',
      date: '2025-01-05',
      dueDate: '2025-01-20'
    },
    {
      id: 'INV-002',
      client: 'Tech Solutions',
      amount: '$850',
      status: 'sent',
      date: '2025-01-03',
      dueDate: '2025-01-18'
    },
    {
      id: 'INV-003',
      client: 'Design Studio',
      amount: '$2,100',
      status: 'draft',
      date: '2025-01-02',
      dueDate: '2025-01-17'
    },
    {
      id: 'INV-004',
      client: 'Marketing Plus',
      amount: '$675',
      status: 'overdue',
      date: '2024-12-28',
      dueDate: '2025-01-12'
    }
  ]

  const monthlyData = [
    { month: 'Jul', revenue: 4000, invoices: 12 },
    { month: 'Aug', revenue: 3000, invoices: 8 },
    { month: 'Sep', revenue: 5000, invoices: 15 },
    { month: 'Oct', revenue: 4500, invoices: 13 },
    { month: 'Nov', revenue: 6000, invoices: 18 },
    { month: 'Dec', revenue: 5500, invoices: 16 },
    { month: 'Jan', revenue: 7000, invoices: 20 }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'sent':
        return <Send className="h-4 w-4 text-blue-500" />
      case 'draft':
        return <FileText className="h-4 w-4 text-gray-500" />
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'sent':
        return 'bg-blue-100 text-blue-800'
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your invoices.</p>
        </div>
        <Link to="/invoices/new">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2 h-4 w-4" />
            New Invoice
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center text-xs text-gray-600 mt-1">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                )}
                <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                  {stat.change}
                </span>
                <span className="ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the past 7 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Invoice Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice Trend</CardTitle>
            <CardDescription>Number of invoices created monthly</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [value, 'Invoices']} />
                <Line type="monotone" dataKey="invoices" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Invoices */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>Your latest invoice activity</CardDescription>
          </div>
          <Link to="/invoices">
            <Button variant="outline" size="sm">
              <Eye className="mr-2 h-4 w-4" />
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(invoice.status)}
                  <div>
                    <div className="font-medium">{invoice.id}</div>
                    <div className="text-sm text-gray-600">{invoice.client}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="font-medium">{invoice.amount}</div>
                    <div className="text-sm text-gray-600">Due: {invoice.dueDate}</div>
                  </div>
                  <Badge className={getStatusColor(invoice.status)}>
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <FileText className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <CardTitle>Create Invoice</CardTitle>
            <CardDescription>Generate a new professional invoice</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <Users className="h-12 w-12 text-purple-600 mx-auto mb-2" />
            <CardTitle>Add Client</CardTitle>
            <CardDescription>Add a new client to your database</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader className="text-center">
            <Send className="h-12 w-12 text-green-600 mx-auto mb-2" />
            <CardTitle>Send Reminder</CardTitle>
            <CardDescription>Send payment reminders to clients</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard


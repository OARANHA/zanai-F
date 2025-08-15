'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Workflow, 
  MessageSquare, 
  FileText, 
  Users, 
  TrendingUp,
  Plus,
  Play,
  Edit,
  Trash2,
  Clock
} from 'lucide-react'

const stats = [
  {
    title: 'Total Chatflows',
    value: '24',
    change: '+12%',
    icon: Workflow,
    color: 'text-blue-600',
  },
  {
    title: 'Active Conversations',
    value: '156',
    change: '+23%',
    icon: MessageSquare,
    color: 'text-green-600',
  },
  {
    title: 'Documents Processed',
    value: '1,234',
    change: '+8%',
    icon: FileText,
    color: 'text-purple-600',
  },
  {
    title: 'Team Members',
    value: '8',
    change: '+2',
    icon: Users,
    color: 'text-orange-600',
  },
]

const recentChatflows = [
  {
    id: 1,
    name: 'Customer Support Bot',
    description: 'AI-powered customer service assistant',
    status: 'active',
    lastModified: '2 hours ago',
    messages: 1245,
  },
  {
    id: 2,
    name: 'Document Q&A System',
    description: 'Question answering on company documents',
    status: 'active',
    lastModified: '1 day ago',
    messages: 892,
  },
  {
    id: 3,
    name: 'Sales Lead Qualifier',
    description: 'Automated lead scoring and qualification',
    status: 'draft',
    lastModified: '3 days ago',
    messages: 0,
  },
  {
    id: 4,
    name: 'Content Generator',
    description: 'AI content creation for marketing',
    status: 'active',
    lastModified: '1 week ago',
    messages: 567,
  },
]

export function DashboardContent() {
  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="mb-4 sm:mb-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Welcome back! Here's what's happening with your AI workflows.
          </p>
        </div>
        <div className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto flex items-center justify-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Chatflow</span>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <p className="text-xs text-green-600 dark:text-green-400">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Chatflows */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <CardTitle>Recent Chatflows</CardTitle>
              <CardDescription>
                Your recently modified AI workflows
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentChatflows.map((chatflow) => (
              <div
                key={chatflow.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors space-y-3 sm:space-y-0"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Workflow className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white truncate">
                      {chatflow.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                      {chatflow.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                        <Clock className="h-3 w-3" />
                        <span>{chatflow.lastModified}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                        <MessageSquare className="h-3 w-3" />
                        <span>{chatflow.messages} messages</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                  <Badge
                    variant={chatflow.status === 'active' ? 'default' : 'secondary'}
                    className="w-fit"
                  >
                    {chatflow.status}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm">
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader className="text-center sm:text-left">
            <CardTitle className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 justify-center sm:justify-start">
              <Plus className="h-5 w-5 text-blue-600 mx-auto sm:mx-0" />
              <span>Create New Chatflow</span>
            </CardTitle>
            <CardDescription>
              Start building your AI workflow from scratch
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader className="text-center sm:text-left">
            <CardTitle className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 justify-center sm:justify-start">
              <FileText className="h-5 w-5 text-green-600 mx-auto sm:mx-0" />
              <span>Upload Documents</span>
            </CardTitle>
            <CardDescription>
              Add documents to your knowledge base
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader className="text-center sm:text-left">
            <CardTitle className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 justify-center sm:justify-start">
              <TrendingUp className="h-5 w-5 text-purple-600 mx-auto sm:mx-0" />
              <span>View Analytics</span>
            </CardTitle>
            <CardDescription>
              Monitor your AI performance metrics
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Workflow, 
  MessageSquare, 
  Users, 
  Clock,
  Play,
  Edit,
  Trash2,
  Copy,
  MoreVertical,
  Eye,
  Share2
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const chatflows = [
  {
    id: 1,
    name: 'Customer Support Bot',
    description: 'AI-powered customer service assistant with multi-language support',
    status: 'active',
    category: 'Customer Service',
    lastModified: '2024-01-15T14:30:00Z',
    messages: 1245,
    users: 89,
    created: '2024-01-10T09:00:00Z',
  },
  {
    id: 2,
    name: 'Document Q&A System',
    description: 'Question answering on company documents and knowledge base',
    status: 'active',
    category: 'Knowledge Base',
    lastModified: '2024-01-14T16:45:00Z',
    messages: 892,
    users: 156,
    created: '2024-01-05T11:30:00Z',
  },
  {
    id: 3,
    name: 'Sales Lead Qualifier',
    description: 'Automated lead scoring and qualification for sales team',
    status: 'draft',
    category: 'Sales',
    lastModified: '2024-01-12T10:20:00Z',
    messages: 0,
    users: 0,
    created: '2024-01-12T10:20:00Z',
  },
  {
    id: 4,
    name: 'Content Generator',
    description: 'AI content creation for marketing and social media',
    status: 'active',
    category: 'Marketing',
    lastModified: '2024-01-08T13:15:00Z',
    messages: 567,
    users: 234,
    created: '2024-01-01T08:00:00Z',
  },
  {
    id: 5,
    name: 'HR Assistant',
    description: 'Employee onboarding and HR policy Q&A system',
    status: 'inactive',
    category: 'Human Resources',
    lastModified: '2024-01-05T15:30:00Z',
    messages: 234,
    users: 67,
    created: '2023-12-20T12:00:00Z',
  },
]

const statusColors = {
  active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  draft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
}

const categoryColors = {
  'Customer Service': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Knowledge Base': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'Sales': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Marketing': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  'Human Resources': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
}

export function ChatflowsContent() {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="p-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chatflows</CardTitle>
            <Workflow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{chatflows.length}</div>
            <p className="text-xs text-muted-foreground">
              {chatflows.filter(c => c.status === 'active').length} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {chatflows.reduce((sum, c) => sum + c.messages, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {chatflows.reduce((sum, c) => sum + c.users, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +23% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2s</div>
            <p className="text-xs text-muted-foreground">
              -0.3s from last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* View Toggle */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            Grid View
          </Button>
          <Button
            variant={viewMode === 'table' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('table')}
          >
            Table View
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chatflows.map((chatflow) => (
            <Card key={chatflow.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{chatflow.name}</CardTitle>
                    <CardDescription>{chatflow.description}</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Play className="h-4 w-4 mr-2" />
                        Test Chatflow
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="h-4 w-4 mr-2" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="h-4 w-4 mr-2" />
                        View Analytics
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className={statusColors[chatflow.status]}>
                    {chatflow.status}
                  </Badge>
                  <Badge className={categoryColors[chatflow.category]}>
                    {chatflow.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Messages</span>
                    <span className="font-medium">{chatflow.messages.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Users</span>
                    <span className="font-medium">{chatflow.users}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Last Modified</span>
                    <span className="font-medium">{formatDate(chatflow.lastModified)}</span>
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Test
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>All Chatflows</CardTitle>
            <CardDescription>
              A comprehensive view of all your AI workflows
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Messages</TableHead>
                  <TableHead>Users</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {chatflows.map((chatflow) => (
                  <TableRow key={chatflow.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{chatflow.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {chatflow.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={categoryColors[chatflow.category]}>
                        {chatflow.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[chatflow.status]}>
                        {chatflow.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{chatflow.messages.toLocaleString()}</TableCell>
                    <TableCell>{chatflow.users}</TableCell>
                    <TableCell>{formatDate(chatflow.lastModified)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="h-4 w-4 mr-2" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
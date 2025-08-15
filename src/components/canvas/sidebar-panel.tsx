'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Plus, 
  Search, 
  MessageSquare, 
  Bot, 
  Database, 
  GitBranch,
  FileText,
  Zap,
  Filter,
  Users,
  Mail,
  Calendar,
  Image
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

interface SidebarPanelProps {
  onAddNode: (type: string, label: string, icon: string) => void
}

const nodeCategories = [
  {
    name: 'Input/Output',
    nodes: [
      { type: 'start', label: 'Start', icon: '🚀', description: 'Beginning of workflow' },
      { type: 'response', label: 'Response', icon: '💬', description: 'Output to user' },
      { type: 'input', label: 'User Input', icon: '📝', description: 'Get user input' },
    ]
  },
  {
    name: 'AI Models',
    nodes: [
      { type: 'llm', label: 'LLM Processor', icon: '🤖', description: 'Large Language Model' },
      { type: 'chat', label: 'Chat Model', icon: '💭', description: 'Chat completion model' },
      { type: 'embedding', label: 'Embedding', icon: '🔤', description: 'Text embedding model' },
    ]
  },
  {
    name: 'Data Processing',
    nodes: [
      { type: 'tool', label: 'Tool Call', icon: '🔧', description: 'Call external tools' },
      { type: 'condition', label: 'Condition', icon: '🔀', description: 'Conditional logic' },
      { type: 'loop', label: 'Loop', icon: '🔄', description: 'Repeat operations' },
    ]
  },
  {
    name: 'Database',
    nodes: [
      { type: 'database', label: 'Vector Store', icon: '🗄️', description: 'Vector database' },
      { type: 'retriever', label: 'Retriever', icon: '🔍', description: 'Document retrieval' },
      { type: 'memory', label: 'Memory', icon: '🧠', description: 'Conversation memory' },
    ]
  },
  {
    name: 'Integration',
    nodes: [
      { type: 'api', label: 'API Call', icon: '🌐', description: 'External API integration' },
      { type: 'webhook', label: 'Webhook', icon: '🔗', description: 'Webhook receiver' },
      { type: 'email', label: 'Email', icon: '📧', description: 'Send emails' },
    ]
  },
  {
    name: 'Utilities',
    nodes: [
      { type: 'text', label: 'Text Processor', icon: '📄', description: 'Text manipulation' },
      { type: 'file', label: 'File Handler', icon: '📁', description: 'File operations' },
      { type: 'timer', label: 'Timer', icon: '⏰', description: 'Time-based operations' },
    ]
  }
]

export function SidebarPanel({ onAddNode }: SidebarPanelProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredCategories = nodeCategories.map(category => ({
    ...category,
    nodes: category.nodes.filter(node =>
      node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.nodes.length > 0)

  return (
    <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          Node Library
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Search nodes..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {filteredCategories.map((category) => (
            <Card key={category.name} className="border-gray-200 dark:border-gray-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {category.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {category.nodes.map((node) => (
                    <Button
                      key={node.type}
                      variant="ghost"
                      className="w-full justify-start h-auto p-3 hover:bg-gray-50 dark:hover:bg-gray-700"
                      onClick={() => onAddNode(node.type, node.label, node.icon)}
                    >
                      <div className="flex items-center space-x-3 w-full">
                        <div className="text-xl">{node.icon}</div>
                        <div className="flex-1 text-left">
                          <div className="font-medium text-sm text-gray-900 dark:text-white">
                            {node.label}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {node.description}
                          </div>
                        </div>
                        <Plus className="h-4 w-4 text-gray-400" />
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start">
            <Filter className="h-4 w-4 mr-2" />
            Filter Nodes
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start">
            <FileText className="h-4 w-4 mr-2" />
            Import Template
          </Button>
        </div>
      </div>
    </div>
  )
}
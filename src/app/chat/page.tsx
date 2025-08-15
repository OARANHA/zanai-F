'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { ChatInterface } from '@/components/chat/chat-interface'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Bot, MessageSquare, Settings } from 'lucide-react'

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedChatflow, setSelectedChatflow] = useState('customer-support-bot')

  const chatflows = [
    { id: 'customer-support-bot', name: 'Customer Support Bot' },
    { id: 'document-qa', name: 'Document Q&A System' },
    { id: 'sales-lead', name: 'Sales Lead Qualifier' },
    { id: 'content-generator', name: 'Content Generator' },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <div className="flex-1 overflow-hidden bg-gray-50 dark:bg-gray-900">
          {/* Chat Header */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Chat Interface
                  </h1>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Chatflow:
                  </span>
                  <Select value={selectedChatflow} onValueChange={setSelectedChatflow}>
                    <SelectTrigger className="w-64">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {chatflows.map((chatflow) => (
                        <SelectItem key={chatflow.id} value={chatflow.id}>
                          {chatflow.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm">
                  <Bot className="h-4 w-4 mr-2" />
                  Test Mode
                </Button>
              </div>
            </div>
          </div>
          
          <ChatInterface selectedChatflow={selectedChatflow} />
        </div>
      </div>
    </div>
  )
}
'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  Send, 
  Paperclip, 
  Mic, 
  StopCircle, 
  Copy, 
  ThumbsUp, 
  ThumbsDown,
  RefreshCw,
  MoreVertical,
  Bot,
  User,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { format } from 'date-fns'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  status?: 'sending' | 'sent' | 'error'
  metadata?: {
    model?: string
    tokens?: number
    responseTime?: number
  }
}

interface ChatInterfaceProps {
  selectedChatflow: string
}

export function ChatInterface({ selectedChatflow }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m your AI assistant. How can I help you today?',
      timestamp: new Date(Date.now() - 300000),
      status: 'sent',
      metadata: {
        model: 'gpt-3.5-turbo',
        tokens: 25,
        responseTime: 1200
      }
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      status: 'sending'
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: `I understand you're saying: "${inputMessage}". This is a simulated response from the ${selectedChatflow} chatflow. In a real implementation, this would connect to your AI workflow backend.`,
        timestamp: new Date(),
        status: 'sent',
        metadata: {
          model: 'gpt-3.5-turbo',
          tokens: Math.floor(Math.random() * 100) + 50,
          responseTime: Math.floor(Math.random() * 2000) + 500
        }
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return format(date, 'HH:mm')
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="flex h-full">
      {/* Mobile History Toggle */}
      <div className="lg:hidden absolute top-4 left-4 z-50">
        <Button 
          size="sm" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="shadow-lg"
        >
          {sidebarOpen ? 'Hide' : 'Show'} History
        </Button>
      </div>

      {/* Chat History Panel */}
      <div className={cn(
        'absolute lg:relative inset-y-0 left-0 z-40 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transform transition-transform duration-300 ease-in-out',
        'lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Chat History
          </h3>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {[
              { id: 1, title: 'Customer Support Chat', preview: 'How do I reset my password?', time: '2 hours ago' },
              { id: 2, title: 'Product Inquiry', preview: 'What are your pricing plans?', time: '1 day ago' },
              { id: 3, title: 'Technical Support', preview: 'I\'m having trouble with the API', time: '2 days ago' },
              { id: 4, title: 'Feature Request', preview: 'Can you add dark mode?', time: '3 days ago' },
            ].map((chat) => (
              <Card 
                key={chat.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-gray-900 dark:text-white truncate">
                        {chat.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                        {chat.preview}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                        {chat.time}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>
      
      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex max-w-full sm:max-w-3xl ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Avatar */}
                    <Avatar className="w-8 h-8 m-2 flex-shrink-0">
                      {message.type === 'user' ? (
                        <>
                          <AvatarImage src="/avatars/user.png" />
                          <AvatarFallback>U</AvatarFallback>
                        </>
                      ) : (
                        <>
                          <AvatarImage src="/avatars/bot.png" />
                          <AvatarFallback>
                            <Bot className="w-4 h-4" />
                          </AvatarFallback>
                        </>
                      )}
                    </Avatar>

                    {/* Message Content */}
                    <div className={`flex-1 ${message.type === 'user' ? 'mr-3' : 'ml-3'}`}>
                      <Card className={`${
                        message.type === 'user' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-white dark:bg-gray-800'
                      }`}>
                        <CardHeader className="pb-2">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-sm flex items-center space-x-2">
                              <span>{message.type === 'user' ? 'You' : 'AI Assistant'}</span>
                              {message.status === 'sending' && (
                                <Clock className="w-3 h-3" />
                              )}
                              {message.status === 'error' && (
                                <AlertCircle className="w-3 h-3" />
                              )}
                              {message.status === 'sent' && (
                                <CheckCircle className="w-3 h-3" />
                              )}
                            </CardTitle>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs opacity-70">
                                {formatTime(message.timestamp)}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
                                onClick={() => copyToClipboard(message.content)}
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="text-sm whitespace-pre-wrap break-words">
                            {message.content}
                          </div>
                          
                          {/* Metadata */}
                          {message.metadata && (
                            <div className="mt-3 pt-3 border-t border-opacity-20">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs opacity-70 space-y-1 sm:space-y-0">
                                {message.metadata.model && (
                                  <span>Model: {message.metadata.model}</span>
                                )}
                                {message.metadata.tokens && (
                                  <span>Tokens: {message.metadata.tokens}</span>
                                )}
                                {message.metadata.responseTime && (
                                  <span>Response: {message.metadata.responseTime}ms</span>
                                )}
                              </div>
                            </div>
                          )}
                          
                          {/* Feedback Buttons */}
                          {message.type === 'assistant' && message.status === 'sent' && (
                            <div className="flex items-center space-x-2 mt-3">
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <ThumbsUp className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <ThumbsDown className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <RefreshCw className="w-3 h-3" />
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex max-w-full sm:max-w-3xl">
                    <Avatar className="w-8 h-8 m-2 flex-shrink-0">
                      <AvatarImage src="/avatars/bot.png" />
                      <AvatarFallback>
                        <Bot className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="ml-3">
                      <Card className="bg-white dark:bg-gray-800">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                            <span className="text-sm text-gray-500">AI is typing...</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="max-w-4xl mx-auto p-4">
            <div className="flex flex-col sm:flex-row sm:items-end space-y-2 sm:space-y-0 sm:space-x-2">
              <div className="flex-1">
                <Textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message here..."
                  className="min-h-[60px] resize-none"
                  rows={1}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Mic className="h-4 w-4" />
                </Button>
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!inputMessage.trim() || isTyping}
                  size="sm"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-2 space-y-2 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="text-xs">
                  Press Enter to send, Shift+Enter for new line
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="text-xs">
                  Clear Chat
                </Button>
                <Button variant="ghost" size="sm" className="text-xs">
                  Export
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
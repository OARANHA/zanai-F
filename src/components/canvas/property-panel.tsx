'use client'

import { Node } from 'reactflow'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Settings, Trash2, Copy, Save } from 'lucide-react'

interface PropertyPanelProps {
  selectedNode: Node | null
}

export function PropertyPanel({ selectedNode }: PropertyPanelProps) {
  if (!selectedNode) {
    return (
      <div className="w-80 lg:w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex items-center justify-center">
        <div className="text-center text-gray-500 dark:text-gray-400 p-4">
          <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-sm">Select a node to view properties</p>
        </div>
      </div>
    )
  }

  const nodeData = selectedNode.data as any

  return (
    <div className="w-80 lg:w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-2 sm:mb-0">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Node Properties
            </h3>
            <Badge variant="secondary" className="mt-1">
              {nodeData.type}
            </Badge>
          </div>
          <div className="flex space-x-1">
            <Button variant="ghost" size="sm">
              <Copy className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Properties Content */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="basic" className="text-xs">Basic</TabsTrigger>
              <TabsTrigger value="advanced" className="text-xs">Advanced</TabsTrigger>
              <TabsTrigger value="config" className="text-xs">Config</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="label">Label</Label>
                <Input
                  id="label"
                  value={nodeData.label}
                  onChange={(e) => {
                    // Update node label
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={nodeData.description}
                  onChange={(e) => {
                    // Update node description
                  }}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Node Type</Label>
                <Select value={nodeData.type}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="start">Start</SelectItem>
                    <SelectItem value="llm">LLM Processor</SelectItem>
                    <SelectItem value="response">Response</SelectItem>
                    <SelectItem value="tool">Tool Call</SelectItem>
                    <SelectItem value="condition">Condition</SelectItem>
                    <SelectItem value="database">Database</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="node-id">Node ID</Label>
                <Input
                  id="node-id"
                  value={selectedNode.id}
                  disabled
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="X"
                    value={selectedNode.position.x}
                    type="number"
                  />
                  <Input
                    placeholder="Y"
                    value={selectedNode.position.y}
                    type="number"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="conditions">Conditions</Label>
                <Textarea
                  id="conditions"
                  placeholder="Enter conditions for this node..."
                  rows={4}
                />
              </div>
            </TabsContent>

            <TabsContent value="config" className="space-y-4">
              {nodeData.type === 'llm' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Select defaultValue="gpt-3.5-turbo">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                        <SelectItem value="gpt-4">GPT-4</SelectItem>
                        <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                        <SelectItem value="claude-3">Claude 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperature</Label>
                    <Input
                      id="temperature"
                      type="number"
                      min="0"
                      max="2"
                      step="0.1"
                      defaultValue="0.7"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="max-tokens">Max Tokens</Label>
                    <Input
                      id="max-tokens"
                      type="number"
                      defaultValue="1000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="system-prompt">System Prompt</Label>
                    <Textarea
                      id="system-prompt"
                      placeholder="Enter system prompt..."
                      rows={4}
                    />
                  </div>
                </>
              )}

              {nodeData.type === 'database' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="database-type">Database Type</Label>
                    <Select defaultValue="vector">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vector">Vector Store</SelectItem>
                        <SelectItem value="sql">SQL Database</SelectItem>
                        <SelectItem value="nosql">NoSQL Database</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="connection-string">Connection String</Label>
                    <Input
                      id="connection-string"
                      placeholder="Enter connection string..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="collection">Collection/Table</Label>
                    <Input
                      id="collection"
                      placeholder="Enter collection name..."
                    />
                  </div>
                </>
              )}

              {nodeData.type === 'response' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="response-type">Response Type</Label>
                    <Select defaultValue="text">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="text">Text</SelectItem>
                        <SelectItem value="json">JSON</SelectItem>
                        <SelectItem value="html">HTML</SelectItem>
                        <SelectItem value="markdown">Markdown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="template">Response Template</Label>
                    <Textarea
                      id="template"
                      placeholder="Enter response template..."
                      rows={6}
                    />
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Button className="w-full">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  )
}
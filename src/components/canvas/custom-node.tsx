'use client'

import { Handle, Position, NodeProps } from 'reactflow'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface CustomNodeData {
  label: string
  type: string
  icon: string
  description: string
}

export function CustomNode({ data }: NodeProps<CustomNodeData>) {
  const getNodeColor = (type: string) => {
    const colors = {
      start: 'bg-green-100 border-green-300',
      llm: 'bg-blue-100 border-blue-300',
      response: 'bg-purple-100 border-purple-300',
      tool: 'bg-orange-100 border-orange-300',
      condition: 'bg-yellow-100 border-yellow-300',
      database: 'bg-red-100 border-red-300',
    }
    return colors[type as keyof typeof colors] || 'bg-gray-100 border-gray-300'
  }

  return (
    <div className="relative">
      {/* Input Handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-blue-500 !border-2 !border-white"
      />
      
      {/* Node Content */}
      <Card className={`${getNodeColor(data.type)} border-2 min-w-[200px] shadow-lg hover:shadow-xl transition-shadow`}>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{data.icon}</div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900 dark:text-gray-100">
                {data.label}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {data.description}
              </div>
              <Badge variant="secondary" className="mt-2 text-xs">
                {data.type}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-blue-500 !border-2 !border-white"
      />
    </div>
  )
}
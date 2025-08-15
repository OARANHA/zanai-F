'use client'

import { useState, useRef, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { 
  ReactFlow, 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeTypes,
  BackgroundVariant
} from 'reactflow'
import 'reactflow/dist/style.css'

import { CustomNode } from './custom-node'
import { SidebarPanel } from './sidebar-panel'
import { PropertyPanel } from './property-panel'

// Node types
const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

// Initial nodes for demo
const initialNodes: Node[] = [
  {
    id: '1',
    type: 'custom',
    position: { x: 100, y: 100 },
    data: { 
      label: 'Start',
      type: 'start',
      icon: '🚀',
      description: 'Beginning of the workflow'
    },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 300, y: 100 },
    data: { 
      label: 'LLM Processor',
      type: 'llm',
      icon: '🤖',
      description: 'Large Language Model processing'
    },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 500, y: 100 },
    data: { 
      label: 'Response',
      type: 'response',
      icon: '💬',
      description: 'Output response to user'
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,
    style: { stroke: '#3b82f6' },
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    animated: true,
    style: { stroke: '#3b82f6' },
  },
]

export function CanvasBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  const addNode = useCallback((type: string, label: string, icon: string) => {
    const newNode: Node = {
      id: `${nodes.length + 1}`,
      type: 'custom',
      position: { x: Math.random() * 400 + 100, y: Math.random() * 400 + 100 },
      data: { 
        label,
        type,
        icon,
        description: `${label} node`
      },
    }
    setNodes((nds) => nds.concat(newNode))
  }, [nodes.length, setNodes])

  return (
    <div className="flex h-full">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden absolute top-4 left-4 z-50">
        <Button 
          size="sm" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="shadow-lg"
        >
          {sidebarOpen ? 'Hide' : 'Show'} Nodes
        </Button>
      </div>

      {/* Sidebar Panel */}
      <div className={cn(
        'absolute lg:relative inset-y-0 left-0 z-40 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out',
        'lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <SidebarPanel onAddNode={addNode} />
      </div>
      
      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Canvas Area */}
      <div className="flex-1 relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Controls />
          <MiniMap />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>
      
      {/* Property Panel */}
      <PropertyPanel selectedNode={selectedNode} />
    </div>
  )
}
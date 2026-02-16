import type { QuestionNode, Edge } from '../types/workflow'
import { QuestionNode as QuestionNodeComponent } from './QuestionNode'
import { GRAY_MEDIUM, PRIMARY } from '../constants/theme'

const NODE_HEIGHT = 124
const NODE_GAP = 80
const CANVAS_TOP_PADDING = 40
const CENTER_X = 400

export interface WorkflowCanvasProps {
  nodes: QuestionNode[]
  edges: Edge[]
}

export function WorkflowCanvas({ nodes, edges }: WorkflowCanvasProps) {
  const nodePositions = nodes.map((_, i) => ({
    top: CANVAS_TOP_PADDING + i * (NODE_HEIGHT + NODE_GAP),
    bottom: CANVAS_TOP_PADDING + i * (NODE_HEIGHT + NODE_GAP) + NODE_HEIGHT,
  }))

  return (
    <div
      className="flex-1 relative overflow-auto"
      style={{
        backgroundColor: GRAY_MEDIUM,
        backgroundImage: 'radial-gradient(circle, #d0d0d0 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
      data-canvas
    >
      <div className="absolute inset-0 flex flex-col items-center pt-10 pb-10">
        {/* Edges drawn behind nodes */}
        <svg
          className="absolute pointer-events-none"
          width={800}
          height={Math.max(500, nodes.length * (NODE_HEIGHT + NODE_GAP) + CANVAS_TOP_PADDING + 124 + 40)}
          style={{ top: 0, left: '50%', transform: 'translateX(-50%)' }}
          aria-hidden
        >
          <defs>
            <marker
              id="arrow-canvas"
              markerUnits="userSpaceOnUse"
              markerWidth="10"
              markerHeight="10"
              refX="14"
              refY="5"
              orient="auto"
            >
              <path
                d="M0,0 L10,5 L0,10 Z"
                fill={PRIMARY}
                stroke={PRIMARY}
                strokeWidth="1"
              />
            </marker>
          </defs>
          {edges.map((edge) => {
            const sourceIdx = nodes.findIndex((n) => n.id === edge.sourceId)
            const targetIdx = nodes.findIndex((n) => n.id === edge.targetId)
            if (sourceIdx < 0 || targetIdx < 0) return null
            const sourceY = nodePositions[sourceIdx]?.bottom ?? 0
            const targetY = nodePositions[targetIdx]?.top ?? 0
            const midY = (sourceY + targetY) / 2
            return (
              <g key={edge.id}>
                <line
                  x1={CENTER_X}
                  y1={sourceY}
                  x2={CENTER_X}
                  y2={midY}
                  stroke={PRIMARY}
                  strokeWidth="2"
                />
                <line
                  x1={CENTER_X}
                  y1={midY}
                  x2={CENTER_X}
                  y2={targetY}
                  stroke={PRIMARY}
                  strokeWidth="2"
                  markerEnd="url(#arrow-canvas)"
                />
              </g>
            )
          })}
        </svg>
        {nodes.map((node, i) => (
          <div
            key={node.id}
            className="relative z-10"
            style={{
              marginTop: i === 0 ? 0 : NODE_GAP,
            }}
          >
            <QuestionNodeComponent text={node.text} />
          </div>
        ))}
      </div>
    </div>
  )
}

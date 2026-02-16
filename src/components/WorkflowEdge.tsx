import { PRIMARY } from '../constants/theme'

export interface WorkflowEdgeProps {
  sourceY: number
  targetY: number
  centerX: number
}

export function WorkflowEdge({ sourceY, targetY, centerX }: WorkflowEdgeProps) {
  return (
    <svg
      className="absolute inset-0 pointer-events-none overflow-visible"
      aria-hidden
    >
      <defs>
        <marker
          id="arrow"
          markerWidth="4"
          markerHeight="4"
          refX="2"
          refY="2"
          orient="auto"
        >
          <path
            d="M0,0 L4,2 L0,4 Z"
            fill="white"
            stroke={PRIMARY}
            strokeWidth="1"
          />
        </marker>
      </defs>
      <line
        x1={centerX}
        y1={sourceY}
        x2={centerX}
        y2={targetY}
        stroke={PRIMARY}
        strokeWidth="2"
        markerEnd="url(#arrow)"
      />
    </svg>
  )
}

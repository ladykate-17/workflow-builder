import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { WorkflowEdge } from './WorkflowEdge'

describe('WorkflowEdge', () => {
  it('renders a line between source and target', () => {
    const { container } = render(
      <WorkflowEdge sourceY={50} targetY={150} centerX={200} />
    )
    const line = container.querySelector('line')
    expect(line).toBeInTheDocument()
    expect(line?.getAttribute('x1')).toBe('200')
    expect(line?.getAttribute('y1')).toBe('50')
    expect(line?.getAttribute('x2')).toBe('200')
    expect(line?.getAttribute('y2')).toBe('150')
  })

  it('renders a directional arrow', () => {
    const { container } = render(
      <WorkflowEdge sourceY={50} targetY={150} centerX={200} />
    )
    const marker = container.querySelector('marker')
    const path = container.querySelector('path')
    expect(marker != null || path != null).toBe(true)
  })
})

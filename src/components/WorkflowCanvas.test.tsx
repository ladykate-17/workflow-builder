import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WorkflowCanvas } from './WorkflowCanvas'
import type { QuestionNode, Edge } from '../types/workflow'
import { NODE_TYPE_QUESTION } from '../constants/copy'

const node1: QuestionNode = {
  id: 'n1',
  type: 'question',
  text: 'First question?',
}
const node2: QuestionNode = {
  id: 'n2',
  type: 'question',
  text: 'Second question?',
}
const edge1: Edge = { id: 'e1', sourceId: 'n1', targetId: 'n2' }

describe('WorkflowCanvas', () => {
  it('renders dotted grid background', () => {
    const { container } = render(
      <WorkflowCanvas nodes={[node1]} edges={[]} />
    )
    const canvas = container.querySelector('[data-canvas]')
    expect(canvas).toBeInTheDocument()
  })

  it('renders all nodes', () => {
    render(<WorkflowCanvas nodes={[node1, node2]} edges={[]} />)
    expect(screen.getByText('First question?')).toBeInTheDocument()
    expect(screen.getByText('Second question?')).toBeInTheDocument()
    expect(screen.getAllByText(NODE_TYPE_QUESTION)).toHaveLength(2)
  })

  it('renders edges when provided', () => {
    const { container } = render(
      <WorkflowCanvas nodes={[node1, node2]} edges={[edge1]} />
    )
    const line = container.querySelector('line')
    expect(line).toBeInTheDocument()
  })
})

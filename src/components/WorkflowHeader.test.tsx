import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { WorkflowHeader } from './WorkflowHeader'
import { APP_TITLE, ADD_NODE_LABEL } from '../constants/copy'

describe('WorkflowHeader', () => {
  it('renders title from constants', () => {
    render(<WorkflowHeader onAddNode={() => {}} />)
    expect(screen.getByText(APP_TITLE)).toBeInTheDocument()
  })

  it('renders Add Node button', () => {
    render(<WorkflowHeader onAddNode={() => {}} />)
    expect(screen.getByRole('button', { name: new RegExp(ADD_NODE_LABEL, 'i') })).toBeInTheDocument()
  })

  it('calls onAddNode when Add Node is clicked', () => {
    const onAddNode = vi.fn()
    render(<WorkflowHeader onAddNode={onAddNode} />)
    fireEvent.click(screen.getByRole('button', { name: new RegExp(ADD_NODE_LABEL, 'i') }))
    expect(onAddNode).toHaveBeenCalledTimes(1)
  })
})

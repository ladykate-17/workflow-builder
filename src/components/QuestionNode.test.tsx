import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QuestionNode } from './QuestionNode'
import { NODE_TYPE_QUESTION } from '../constants/copy'

const sampleText =
  'What percentage does the plan cover for co-insurance on diagnostic lab services?'

describe('QuestionNode', () => {
  it('renders node type label Question', () => {
    render(<QuestionNode text={sampleText} />)
    expect(screen.getByText(NODE_TYPE_QUESTION)).toBeInTheDocument()
  })

  it('renders the question text', () => {
    render(<QuestionNode text={sampleText} />)
    expect(screen.getByText(sampleText)).toBeInTheDocument()
  })

  it('renders an input handle (top) and output handle (bottom)', () => {
    render(<QuestionNode text={sampleText} />)
    const inputHandle = document.querySelector('[data-handle="input"]')
    const outputHandle = document.querySelector('[data-handle="output"]')
    expect(inputHandle).toBeInTheDocument()
    expect(outputHandle).toBeInTheDocument()
  })
})

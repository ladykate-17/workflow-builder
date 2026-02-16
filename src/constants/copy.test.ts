import { describe, it, expect } from 'vitest'
import { APP_TITLE, ADD_NODE_LABEL, NODE_TYPE_QUESTION } from './copy'

describe('copy', () => {
  it('exports non-empty APP_TITLE', () => {
    expect(APP_TITLE).toBe('Workflow Builder')
    expect(APP_TITLE.length).toBeGreaterThan(0)
  })

  it('exports non-empty ADD_NODE_LABEL', () => {
    expect(ADD_NODE_LABEL).toBe('Add Node')
    expect(ADD_NODE_LABEL.length).toBeGreaterThan(0)
  })

  it('exports non-empty NODE_TYPE_QUESTION', () => {
    expect(NODE_TYPE_QUESTION).toBe('Question')
    expect(NODE_TYPE_QUESTION.length).toBeGreaterThan(0)
  })
})

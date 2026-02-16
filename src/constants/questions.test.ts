import { describe, it, expect } from 'vitest'
import { PREDEFINED_QUESTIONS } from './questions'

describe('questions', () => {
  it('exports a non-empty array', () => {
    expect(PREDEFINED_QUESTIONS).toBeInstanceOf(Array)
    expect(PREDEFINED_QUESTIONS.length).toBeGreaterThan(0)
  })

  it('has every item as non-empty string', () => {
    PREDEFINED_QUESTIONS.forEach((q) => {
      expect(typeof q).toBe('string')
      expect(q.length).toBeGreaterThan(0)
      expect(q.trim()).toBe(q)
    })
  })

  it('first question matches design (co-insurance diagnostic lab)', () => {
    const first = PREDEFINED_QUESTIONS[0]
    expect(first).toContain('percentage')
    expect(first).toContain('co-insurance')
    expect(first).toContain('diagnostic lab')
  })
})

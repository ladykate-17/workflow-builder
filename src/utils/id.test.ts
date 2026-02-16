import { describe, it, expect } from 'vitest'
import { generateNodeId, generateEdgeId } from './id'

describe('generateNodeId', () => {
  it('returns a non-empty string', () => {
    const id = generateNodeId()
    expect(typeof id).toBe('string')
    expect(id.length).toBeGreaterThan(0)
  })

  it('returns different values on consecutive calls', () => {
    const a = generateNodeId()
    const b = generateNodeId()
    expect(a).not.toBe(b)
  })
})

describe('generateEdgeId', () => {
  it('returns a non-empty string', () => {
    const id = generateEdgeId()
    expect(typeof id).toBe('string')
    expect(id.length).toBeGreaterThan(0)
  })

  it('returns different values on consecutive calls', () => {
    const a = generateEdgeId()
    const b = generateEdgeId()
    expect(a).not.toBe(b)
  })
})

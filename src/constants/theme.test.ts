import { describe, it, expect } from 'vitest'
import { PRIMARY, GRAY_MEDIUM, BLACK } from './theme'

describe('theme', () => {
  it('exports primary color as #a500dd', () => {
    expect(PRIMARY).toBe('#a500dd')
  })

  it('exports gray medium as #f5f5f5', () => {
    expect(GRAY_MEDIUM).toBe('#f5f5f5')
  })

  it('exports black as #0a0a0a', () => {
    expect(BLACK).toBe('#0a0a0a')
  })
})

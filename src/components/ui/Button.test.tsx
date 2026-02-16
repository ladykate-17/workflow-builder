import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Add Node</Button>)
    expect(screen.getByRole('button', { name: /add node/i })).toBeInTheDocument()
  })

  it('calls onClick once when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Add Node</Button>)
    fireEvent.click(screen.getByRole('button', { name: /add node/i }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('is accessible with visible text', () => {
    render(<Button>Add Node</Button>)
    const btn = screen.getByRole('button', { name: /add node/i })
    expect(btn).toBeInTheDocument()
  })
})

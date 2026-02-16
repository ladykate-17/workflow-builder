import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { APP_TITLE, ADD_NODE_LABEL } from './constants/copy'
import { PREDEFINED_QUESTIONS } from './constants/questions'
import { PRIMARY, GRAY_MEDIUM } from './constants/theme'

describe('App', () => {
  it('shows Workflow Builder header and at least one Question node on load', () => {
    render(<App />)
    expect(screen.getByText(APP_TITLE)).toBeInTheDocument()
    expect(screen.getByText(PREDEFINED_QUESTIONS[0])).toBeInTheDocument()
  })

  it('adds a node when Add Node is clicked', () => {
    render(<App />)
    expect(screen.getByText(PREDEFINED_QUESTIONS[0])).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: new RegExp(ADD_NODE_LABEL, 'i') }))
    expect(screen.getByText(PREDEFINED_QUESTIONS[1])).toBeInTheDocument()
  })

  it('adds another node on second Add Node click', () => {
    render(<App />)
    const addButton = screen.getByRole('button', { name: new RegExp(ADD_NODE_LABEL, 'i') })
    fireEvent.click(addButton)
    fireEvent.click(addButton)
    expect(screen.getByText(PREDEFINED_QUESTIONS[0])).toBeInTheDocument()
    expect(screen.getByText(PREDEFINED_QUESTIONS[1])).toBeInTheDocument()
    expect(screen.getByText(PREDEFINED_QUESTIONS[2])).toBeInTheDocument()
  })

  it('Add Node button uses primary color from theme', () => {
    render(<App />)
    const btn = screen.getByRole('button', { name: new RegExp(ADD_NODE_LABEL, 'i') })
    const bg = btn.style.backgroundColor
    expect(bg === PRIMARY || bg === 'rgb(165, 0, 221)').toBe(true)
  })

  it('canvas uses medium gray background from theme', () => {
    const { container } = render(<App />)
    const canvas = container.querySelector('[data-canvas]')
    expect(canvas).toBeInTheDocument()
    const bg = (canvas as HTMLElement).style.backgroundColor
    expect(bg === GRAY_MEDIUM || bg === 'rgb(245, 245, 245)').toBe(true)
  })
})

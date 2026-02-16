import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useWorkflow } from './useWorkflow'
import { PREDEFINED_QUESTIONS } from '../constants/questions'

describe('useWorkflow', () => {
  it('initial state has one node and no edges', () => {
    const { result } = renderHook(() => useWorkflow())
    expect(result.current.nodes).toHaveLength(1)
    expect(result.current.edges).toHaveLength(0)
  })

  it('initial node has correct shape (id, type question, text from predefined list)', () => {
    const { result } = renderHook(() => useWorkflow())
    const [node] = result.current.nodes
    expect(node.id).toBeDefined()
    expect(typeof node.id).toBe('string')
    expect(node.id.length).toBeGreaterThan(0)
    expect(node.type).toBe('question')
    expect(PREDEFINED_QUESTIONS).toContain(node.text)
  })

  it('addNode appends a new node and node count increases by 1', () => {
    const { result } = renderHook(() => useWorkflow())
    expect(result.current.nodes).toHaveLength(1)
    act(() => {
      result.current.addNode()
    })
    expect(result.current.nodes).toHaveLength(2)
    act(() => {
      result.current.addNode()
    })
    expect(result.current.nodes).toHaveLength(3)
  })

  it('addNode uses next predefined question in order', () => {
    const { result } = renderHook(() => useWorkflow())
    const firstText = result.current.nodes[0].text
    expect(firstText).toBe(PREDEFINED_QUESTIONS[0])
    act(() => {
      result.current.addNode()
    })
    expect(result.current.nodes[1].text).toBe(PREDEFINED_QUESTIONS[1])
    act(() => {
      result.current.addNode()
    })
    expect(result.current.nodes[2].text).toBe(PREDEFINED_QUESTIONS[2])
  })

  it('after adding second node, one edge exists from first to second', () => {
    const { result } = renderHook(() => useWorkflow())
    act(() => {
      result.current.addNode()
    })
    expect(result.current.edges).toHaveLength(1)
    const [edge] = result.current.edges
    expect(edge.sourceId).toBe(result.current.nodes[0].id)
    expect(edge.targetId).toBe(result.current.nodes[1].id)
  })

  it('each node has a unique id', () => {
    const { result } = renderHook(() => useWorkflow())
    act(() => {
      result.current.addNode()
      result.current.addNode()
    })
    const ids = result.current.nodes.map((n) => n.id)
    const unique = new Set(ids)
    expect(unique.size).toBe(ids.length)
  })
})

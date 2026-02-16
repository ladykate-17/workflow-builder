import { useState, useCallback } from 'react'
import type { QuestionNode, Edge } from '../types/workflow'
import { PREDEFINED_QUESTIONS } from '../constants/questions'
import { generateNodeId, generateEdgeId } from '../utils/id'

function createInitialNode(): QuestionNode {
  return {
    id: generateNodeId(),
    type: 'question',
    text: PREDEFINED_QUESTIONS[0],
  }
}

export function useWorkflow() {
  const [nodes, setNodes] = useState<QuestionNode[]>(() => [createInitialNode()])
  const [edges, setEdges] = useState<Edge[]>([])

  const addNode = useCallback(() => {
    const nextIndex = nodes.length % PREDEFINED_QUESTIONS.length
    const text = PREDEFINED_QUESTIONS[nextIndex]
    const newNode: QuestionNode = {
      id: generateNodeId(),
      type: 'question',
      text,
    }
    const lastNode = nodes[nodes.length - 1]
    const newEdge: Edge = {
      id: generateEdgeId(),
      sourceId: lastNode.id,
      targetId: newNode.id,
    }
    setNodes((prev) => [...prev, newNode])
    setEdges((prev) => [...prev, newEdge])
  }, [nodes])

  return { nodes, edges, addNode }
}

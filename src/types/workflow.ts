/** Question node shown in the workflow (PRD: nodes represent questions). */
export interface QuestionNode {
  id: string
  type: 'question'
  text: string
}

/** Edge connecting two nodes (source output → target input). */
export interface Edge {
  id: string
  sourceId: string
  targetId: string
}

/** Workflow state: nodes and edges in sequence. */
export interface WorkflowState {
  nodes: QuestionNode[]
  edges: Edge[]
}

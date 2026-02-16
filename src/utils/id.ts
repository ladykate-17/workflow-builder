let nodeCounter = 0
let edgeCounter = 0

export function generateNodeId(): string {
  nodeCounter += 1
  return `node-${nodeCounter}`
}

export function generateEdgeId(): string {
  edgeCounter += 1
  return `edge-${edgeCounter}`
}

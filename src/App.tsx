import { useWorkflow } from './hooks/useWorkflow'
import { WorkflowHeader } from './components/WorkflowHeader'
import { WorkflowCanvas } from './components/WorkflowCanvas'
import './index.css'

function App() {
  const { nodes, edges, addNode } = useWorkflow()

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WorkflowHeader onAddNode={addNode} />
      <WorkflowCanvas nodes={nodes} edges={edges} />
    </div>
  )
}

export default App

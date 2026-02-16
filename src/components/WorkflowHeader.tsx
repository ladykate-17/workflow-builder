import { Button } from './ui/Button'
import { APP_TITLE, ADD_NODE_LABEL } from '../constants/copy'
import { PRIMARY, BLACK } from '../constants/theme'
import { Plus } from 'lucide-react'

export interface WorkflowHeaderProps {
  onAddNode: () => void
}

export function WorkflowHeader({ onAddNode }: WorkflowHeaderProps) {
  return (
    <header className="flex items-center justify-between h-16 px-4 border-b border-gray-200 bg-white">
      <h1 className="text-xl font-semibold" style={{ color: BLACK }}>{APP_TITLE}</h1>
      <Button
        onClick={onAddNode}
        className="flex items-center gap-2 rounded-lg px-4 py-2 text-white hover:opacity-90"
        style={{ backgroundColor: PRIMARY }}
      >
        <Plus className="w-4 h-4" aria-hidden />
        {ADD_NODE_LABEL}
      </Button>
    </header>
  )
}

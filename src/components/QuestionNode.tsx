import { MessageCircleQuestionMark } from 'lucide-react'
import { NODE_TYPE_QUESTION } from '../constants/copy'
import { PRIMARY, BLACK } from '../constants/theme'

export interface QuestionNodeProps {
  text: string
}

export function QuestionNode({ text }: QuestionNodeProps) {
  return (
    <div className="relative bg-white rounded-[14px] shadow-md p-4 w-[300px] h-[124px] flex flex-col">
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2"
        style={{ borderColor: PRIMARY }}
        data-handle="input"
        aria-hidden
      />
      <div className="flex items-center gap-2 mb-2">
        <MessageCircleQuestionMark className="w-5 h-5" style={{ color: BLACK }} aria-hidden />
        <span className="font-semibold" style={{ color: BLACK }}>{NODE_TYPE_QUESTION}</span>
      </div>
      <div className="-mx-4 border-b border-gray-200 mb-2" aria-hidden />
      <p className="text-sm flex-1 min-h-0 overflow-hidden" style={{ color: BLACK }}>{text}</p>
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-white border-2"
        style={{ borderColor: PRIMARY }}
        data-handle="output"
        aria-hidden
      />
    </div>
  )
}

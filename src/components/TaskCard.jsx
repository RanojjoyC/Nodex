import { Trash2, CheckCircle, Circle } from 'lucide-react'
import { formatDate, isOverdue, priorityColor, statusColor } from '../utils/helpers'

export default function TaskCard({ task, subjectName, onToggle, onDelete }) {
  const overdue = isOverdue(task.deadline, task.status)

  return (
    <div className={`bg-gray-900 rounded-xl p-4 border ${overdue ? 'border-red-800' : 'border-gray-800'}`}>
      <div className="flex items-start gap-3">
        {/* Toggle checkbox */}
        <button onClick={() => onToggle(task.id)} className="mt-0.5 text-violet-400 flex-shrink-0">
          {task.status === 'Completed' ? <CheckCircle size={18} /> : <Circle size={18} />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`font-medium text-sm ${task.status === 'Completed' ? 'line-through text-gray-500' : 'text-white'}`}>
            {task.title}
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-xs text-gray-400">{subjectName}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>
              {task.priority}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[task.status]}`}>
              {task.status}
            </span>
            <span className={`text-xs ${overdue ? 'text-red-400' : 'text-gray-400'}`}>
              {overdue ? '⚠ Overdue · ' : ''}{formatDate(task.deadline)}
            </span>
          </div>
        </div>

        <button onClick={() => onDelete(task.id)} className="text-gray-600 hover:text-red-400 transition flex-shrink-0">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  )
}
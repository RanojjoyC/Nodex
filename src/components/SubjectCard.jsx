import { Trash2 } from 'lucide-react'
import { subjectColorMap, statusColor } from '../utils/helpers'

export default function SubjectCard({ subject, topics, onDelete }) {
  const borderClass = subjectColorMap[subject.color] || 'border-violet-500'
  const completed   = topics.filter(t => t.status === 'Completed').length

  return (
    <div className={`bg-gray-900 border-l-4 ${borderClass} rounded-xl p-4`}>
      {/*Header*/}
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-white">{subject.name}</h3>
          <p className="text-xs text-gray-400">{subject.description}</p>
        </div>
        <button onClick={() => onDelete(subject.id)} className="text-gray-600 hover:text-red-400 transition">
          <Trash2 size={15} />
        </button>
      </div>

      {/*Progress bar*/}
      <div className="mt-3">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{completed}/{topics.length} topics done</span>
          <span>{topics.length > 0 ? Math.round((completed / topics.length) * 100) : 0}%</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full">
          <div
            className="h-1.5 bg-violet-500 rounded-full transition-all"
            style={{ width: `${topics.length > 0 ? (completed / topics.length) * 100 : 0}%` }}
          />
        </div>
      </div>

      {/*Topics list*/}
      <div className="mt-3 flex flex-col gap-1">
        {topics.map(topic => (
          <div key={topic.id} className="flex justify-between items-center text-xs">
            <span className="text-gray-300">{topic.name}</span>
            <span className={`px-2 py-0.5 rounded-full ${statusColor[topic.status]}`}>
              {topic.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
import { useStudy } from '../context/StudyContext'
import { statusColor } from '../utils/helpers'
import { BookMarked } from 'lucide-react'

export default function RevisionList() {
  const { topics, subjects } = useStudy()

  const revisionTopics = topics.filter(t => t.status === 'Needs Revision')

  if (revisionTopics.length === 0)
    return <p className="text-gray-500 text-sm">No topics need revision right now 🎉</p>

  return (
    <div className="flex flex-col gap-2">
      {revisionTopics.map(topic => {
        const subject = subjects.find(s => s.id === topic.subjectId)
        return (
          <div key={topic.id} className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3">
            <BookMarked size={15} className="text-amber-400 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{topic.name}</p>
              <p className="text-xs text-gray-400">{subject?.name}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor['Needs Revision']}`}>
              Revision
            </span>
          </div>
        )
      })}
    </div>
  )
} 
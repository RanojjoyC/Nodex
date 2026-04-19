import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { statusColor } from '../utils/helpers'
import { toast } from 'react-toastify'
import { addDays, format } from 'date-fns'

const STATUS_OPTIONS = ['Not Started','In Progress','Completed','Needs Revision']

export default function Revision() {
  const { topics, subjects, updateTopic } = useStudy()

  // Topics that need revision or are completed (candidates for re-revision)
  const revisionTopics = topics.filter(t =>
    t.status === 'Needs Revision' || t.status === 'Completed'
  )

  function scheduleRevision(topicId) {
    updateTopic(topicId, { status: 'Needs Revision' })
    toast.success('Marked for revision!')
  }

  function markDone(topicId) {
    updateTopic(topicId, { status: 'Completed' })
    toast.success('Revision done!')
  }

  // Suggested revision date = 3 days from now
  const suggestedDate = format(addDays(new Date(), 3), 'MMM dd, yyyy')

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Revision Planner</h1>
        <p className="text-gray-400 text-sm">Schedule and track your revision sessions</p>
      </div>

      {/* Suggested date banner */}
      <div className="bg-amber-500/10 border border-amber-600/30 rounded-xl p-4 text-sm text-amber-300">
        📅 Suggested next revision date: <strong>{suggestedDate}</strong>
        <span className="text-amber-400/60 ml-2">(3 days from today)</span>
      </div>

      {/* All topics with status controls */}
      <div className="space-y-3">
        {topics.map(topic => {
          const subject = subjects.find(s => s.id === topic.subjectId)
          return (
            <div key={topic.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{topic.name}</p>
                <p className="text-xs text-gray-400">{subject?.name} · {topic.difficulty}</p>
                {topic.notes && <p className="text-xs text-gray-500 mt-1 italic">{topic.notes}</p>}
              </div>

              {/* Status dropdown */}
              <select
                value={topic.status}
                onChange={e => updateTopic(topic.id, { status: e.target.value })}
                className="input w-40 text-xs"
              >
                {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
              </select>

              {/* Quick action buttons */}
              {topic.status !== 'Needs Revision' && (
                <button onClick={() => scheduleRevision(topic.id)}
                  className="text-xs btn-secondary whitespace-nowrap">
                  Plan Revision
                </button>
              )}
              {topic.status === 'Needs Revision' && (
                <button onClick={() => markDone(topic.id)}
                  className="text-xs bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded-lg transition whitespace-nowrap">
                  Done ✓
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
import { useStudy } from '../context/StudyContext'

export function useProgress() {
  const { tasks, topics } = useStudy()

  const total     = tasks.length
  const completed = tasks.filter(t => t.status === 'Completed').length
  const pending   = tasks.filter(t => t.status === 'Pending').length
  const overdue   = tasks.filter(t => {
    return t.status !== 'Completed' && new Date(t.deadline) < new Date()
  }).length
  const revision  = topics.filter(t => t.status === 'Needs Revision').length

  // how much completed (%)
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  return { total, completed, pending, overdue, revision, percent }
}
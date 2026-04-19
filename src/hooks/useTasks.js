import { useStudy } from '../context/StudyContext'

export function useTasks() {
  const { tasks, addTask, updateTask, deleteTask } = useStudy()

  // to mark a task completed/pending/overdue/idk
  function toggleTask(id) {
    const task = tasks.find(t => t.id === id)
    if (!task) return
    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed'
    updateTask(id, { status: newStatus })
  }

  return { tasks, addTask, updateTask, deleteTask, toggleTask }
}

// main job is to:
// 1. find tasks
// 2. switch status: Compelted to Pending and Pending to Completed
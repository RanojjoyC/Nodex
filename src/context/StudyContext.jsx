import { createContext, useContext, useEffect, useState } from 'react'

const StudyContext = createContext()

const STORAGE_KEY = 'nodex-study-v1'

function readStored() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return null
    const { subjects, topics, tasks } = data
    if (!Array.isArray(subjects) || !Array.isArray(topics) || !Array.isArray(tasks)) return null
    return { subjects, topics, tasks }
  } catch {
    return null
  }
}

const stored = readStored()

// hook to use the context
export function useStudy() {
  return useContext(StudyContext)
}

// sample data for now
const initSubjects = [
  { id: '1', name: 'Data Structures', description: 'Arrays, Trees, Graphs', color: 'violet' },
  { id: '2', name: 'Algorithms',      description: 'Sorting, DP, Greedy',   color: 'blue'   },
]
const initTopics = [
  { id: '1', subjectId: '1', name: 'Binary Trees',       difficulty: 'Medium', status: 'Completed',      notes: 'Practice LeetCode problems' },
  { id: '2', subjectId: '1', name: 'Graph Algorithms',   difficulty: 'Hard',   status: 'In Progress',    notes: 'BFS and DFS done' },
  { id: '3', subjectId: '2', name: 'Dynamic Programming',difficulty: 'Hard',   status: 'Not Started',    notes: '' },
  { id: '4', subjectId: '2', name: 'Binary Search',      difficulty: 'Easy',   status: 'Needs Revision', notes: 'Review edge cases' },
]
const initTasks = [
  { id: '1', title: 'Solve 10 Binary Tree problems', subject: '1', topic: '1', deadline: '2025-07-20', priority: 'High',   status: 'Completed' },
  { id: '2', title: 'Revise Graph BFS/DFS',           subject: '1', topic: '2', deadline: '2025-07-25', priority: 'High',   status: 'Pending'   },
  { id: '3', title: 'Read DP chapter',                subject: '2', topic: '3', deadline: '2025-07-30', priority: 'Medium', status: 'Pending'   },
  { id: '4', title: 'Practice Binary Search',         subject: '2', topic: '4', deadline: '2025-07-18', priority: 'Low',    status: 'Pending'   },
]

export function StudyProvider({ children }) {
  const [subjects, setSubjects] = useState(stored?.subjects ?? initSubjects)
  const [topics,   setTopics]   = useState(stored?.topics ?? initTopics)
  const [tasks,    setTasks]    = useState(stored?.tasks ?? initTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ subjects, topics, tasks }))
    } catch {
      /* private mode */
    }
  }, [subjects, topics, tasks])
  
  // subjects
  function addSubject(subject) {
    setSubjects(prev => [...prev, { ...subject, id: Date.now().toString() }])
  }
  function deleteSubject(id) {
    setSubjects(prev => prev.filter(s => s.id !== id))
    setTopics(prev => prev.filter(t => t.subjectId !== id))
  }

  // topics
  function addTopic(topic) {
    setTopics(prev => [...prev, { ...topic, id: Date.now().toString() }])
  }
  function updateTopic(id, updates) {
    setTopics(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }
  function deleteTopic(id) {
    setTopics(prev => prev.filter(t => t.id !== id))
  }

  // tasks
  function addTask(task) {
    setTasks(prev => [...prev, { ...task, id: Date.now().toString() }])
  }
  function updateTask(id, updates) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const value = {
    subjects, addSubject, deleteSubject,
    topics,   addTopic,   updateTopic,   deleteTopic,
    tasks,    addTask,    updateTask,    deleteTask,
  }

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
}
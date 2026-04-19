import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'
import { useStudy } from '../context/StudyContext'
import TaskCard from '../components/TaskCard'
import SearchBar from '../components/SearchBar'
import { useDebounce } from '../hooks/useDebounce'
import { toast } from 'react-toastify'
import { X } from 'lucide-react'
import { isOverdue } from '../utils/helpers'

const TABS     = ['All','Pending','Completed','Overdue','Revision']
const PRIORITY = ['Low','Medium','High']

export default function Tasks() {
  const { tasks, addTask, deleteTask, toggleTask } = useTasks()
  const { subjects, topics } = useStudy()

  const [tab,      setTab]      = useState('All')
  const [search,   setSearch]   = useState('')
  const [showForm, setShowForm] = useState(false)
  const [filter,   setFilter]   = useState({ subject:'', priority:'' })
  const [form,     setForm]     = useState({
    title:'', subject:'', topic:'', deadline:'', priority:'Medium', status:'Pending'
  })

  const q = useDebounce(search)

  // Filter by active tab
  function byTab(t) {
    if (tab === 'All')       return true
    if (tab === 'Pending')   return t.status === 'Pending'
    if (tab === 'Completed') return t.status === 'Completed'
    if (tab === 'Overdue')   return isOverdue(t.deadline, t.status)
    if (tab === 'Revision')  return t.status === 'Revision'
    return true
  }

  const visible = tasks
    .filter(byTab)
    .filter(t => !filter.subject  || t.subject  === filter.subject)
    .filter(t => !filter.priority || t.priority === filter.priority)
    .filter(t => t.title.toLowerCase().includes(q.toLowerCase()))

  function handleAdd(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.subject) return
    addTask(form)
    setForm({ title:'', subject:'', topic:'', deadline:'', priority:'Medium', status:'Pending' })
    setShowForm(false)
    toast.success('Task added!')
  }

  function handleDelete(id) {
    deleteTask(id)
    toast.info('Task removed')
  }

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Tasks</h1>
          <p className="text-gray-400 text-sm">Manage your study tasks</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">+ Task</button>
      </div>

      {/* Add Task Form */}
      {showForm && (
        <form onSubmit={handleAdd} className="bg-gray-900 border border-violet-700 rounded-xl p-4 space-y-3">
          <div className="flex justify-between">
            <p className="font-semibold text-white">New Task</p>
            <button type="button" onClick={() => setShowForm(false)}><X size={16} className="text-gray-400" /></button>
          </div>
          <input className="input" placeholder="Task title" value={form.title}
            onChange={e => setForm({...form, title: e.target.value})} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={form.subject}
              onChange={e => setForm({...form, subject: e.target.value})}>
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select className="input" value={form.topic}
              onChange={e => setForm({...form, topic: e.target.value})}>
              <option value="">Select Topic</option>
              {topics.filter(t => t.subjectId === form.subject).map(t =>
                <option key={t.id} value={t.id}>{t.name}</option>
              )}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={form.priority}
              onChange={e => setForm({...form, priority: e.target.value})}>
              {PRIORITY.map(p => <option key={p}>{p}</option>)}
            </select>
            <input type="date" className="input" value={form.deadline}
              onChange={e => setForm({...form, deadline: e.target.value})} />
          </div>
          <button type="submit" className="btn-primary w-full">Add Task</button>
        </form>
      )}

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search tasks..." />
        </div>
        <select className="input sm:w-40" value={filter.subject}
          onChange={e => setFilter({...filter, subject: e.target.value})}>
          <option value="">All Subjects</option>
          {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select className="input sm:w-36" value={filter.priority}
          onChange={e => setFilter({...filter, priority: e.target.value})}>
          <option value="">All Priorities</option>
          {PRIORITY.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-800 pb-1 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition
              ${tab === t ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}>
            {t}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-3">
        {visible.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            subjectName={subjects.find(s => s.id === task.subject)?.name || '—'}
            onToggle={toggleTask}
            onDelete={handleDelete}
          />
        ))}
        {visible.length === 0 && (
          <p className="text-gray-500 text-sm text-center py-10">No tasks found.</p>
        )}
      </div>
    </div>
  )
}
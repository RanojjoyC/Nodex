import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { useSubjects } from '../hooks/useSubjects'
import SubjectCard from '../components/SubjectCard'
import SearchBar from '../components/SearchBar'
import { useDebounce } from '../hooks/useDebounce'
import { toast } from 'react-toastify'
import { Plus, X } from 'lucide-react'

const COLORS  = ['violet','blue','green','rose','amber']
const STATUS  = ['Not Started','In Progress','Completed','Needs Revision']
const DIFF    = ['Easy','Medium','Hard']

export default function Subjects() {
  const { subjects, addSubject, deleteSubject, getTopicsForSubject } = useSubjects()
  const { addTopic, updateTopic, deleteTopic, topics } = useStudy()

  const [search,   setSearch]   = useState('')
  const [showSub,  setShowSub]  = useState(false)  // show add-subject form
  const [showTop,  setShowTop]  = useState(false)  // show add-topic form
  const [subForm,  setSubForm]  = useState({ name:'', description:'', color:'violet' })
  const [topForm,  setTopForm]  = useState({ subjectId:'', name:'', difficulty:'Easy', status:'Not Started', notes:'' })

  const q = useDebounce(search)
  const filtered = subjects.filter(s => s.name.toLowerCase().includes(q.toLowerCase()))

  function handleAddSubject(e) {
    e.preventDefault()
    if (!subForm.name.trim()) return
    addSubject(subForm)
    setSubForm({ name:'', description:'', color:'violet' })
    setShowSub(false)
    toast.success('Subject added!')
  }

  function handleAddTopic(e) {
    e.preventDefault()
    if (!topForm.name.trim() || !topForm.subjectId) return
    addTopic(topForm)
    setTopForm({ subjectId:'', name:'', difficulty:'Easy', status:'Not Started', notes:'' })
    setShowTop(false)
    toast.success('Topic added!')
  }

  function handleDeleteSubject(id) {
    deleteSubject(id)
    toast.info('Subject removed')
  }

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Subjects</h1>
          <p className="text-gray-400 text-sm">Manage your subjects and topics</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowTop(!showTop)} className="btn-secondary text-sm">+ Topic</button>
          <button onClick={() => setShowSub(!showSub)} className="btn-primary text-sm">+ Subject</button>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search subjects..." />

      {/* Add Subject Form */}
      {showSub && (
        <form onSubmit={handleAddSubject} className="bg-gray-900 border border-violet-700 rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="font-semibold text-white">New Subject</p>
            <button type="button" onClick={() => setShowSub(false)}><X size={16} className="text-gray-400" /></button>
          </div>
          <input className="input" placeholder="Subject name" value={subForm.name}
            onChange={e => setSubForm({...subForm, name: e.target.value})} />
          <input className="input" placeholder="Description" value={subForm.description}
            onChange={e => setSubForm({...subForm, description: e.target.value})} />
          <div className="flex gap-2">
            {COLORS.map(c => (
              <button key={c} type="button"
                onClick={() => setSubForm({...subForm, color: c})}
                className={`w-7 h-7 rounded-full bg-${c}-500 border-2 transition
                  ${subForm.color === c ? 'border-white scale-110' : 'border-transparent'}`}
              />
            ))}
          </div>
          <button type="submit" className="btn-primary w-full">Add Subject</button>
        </form>
      )}

      {/* Add Topic Form */}
      {showTop && (
        <form onSubmit={handleAddTopic} className="bg-gray-900 border border-blue-700 rounded-xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="font-semibold text-white">New Topic</p>
            <button type="button" onClick={() => setShowTop(false)}><X size={16} className="text-gray-400" /></button>
          </div>
          <select className="input" value={topForm.subjectId}
            onChange={e => setTopForm({...topForm, subjectId: e.target.value})}>
            <option value="">Select Subject</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <input className="input" placeholder="Topic name" value={topForm.name}
            onChange={e => setTopForm({...topForm, name: e.target.value})} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={topForm.difficulty}
              onChange={e => setTopForm({...topForm, difficulty: e.target.value})}>
              {DIFF.map(d => <option key={d}>{d}</option>)}
            </select>
            <select className="input" value={topForm.status}
              onChange={e => setTopForm({...topForm, status: e.target.value})}>
              {STATUS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <textarea className="input" placeholder="Notes (optional)" rows={2} value={topForm.notes}
            onChange={e => setTopForm({...topForm, notes: e.target.value})} />
          <button type="submit" className="btn-primary w-full">Add Topic</button>
        </form>
      )}

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map(subject => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            topics={getTopicsForSubject(subject.id)}
            onDelete={handleDeleteSubject}
          />
        ))}
        {filtered.length === 0 && (
          <p className="text-gray-500 text-sm col-span-2">No subjects found. Add one!</p>
        )}
      </div>
    </div>
  )
}
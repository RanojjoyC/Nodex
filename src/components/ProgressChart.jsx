import { useStudy } from '../context/StudyContext'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

export default function ProgressChart() {
  const { subjects, topics, tasks } = useStudy()

  const data = subjects.map(subject => {
    const subjectTasks     = tasks.filter(t => t.subject === subject.id)
    const completedTasks   = subjectTasks.filter(t => t.status === 'Completed').length
    return {
      name:      subject.name.split(' ')[0],
      total:     subjectTasks.length,
      completed: completedTasks,
    }
  })

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} barSize={24}>
        <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
          labelStyle={{ color: '#f9fafb' }}
        />
        <Bar dataKey="total"     fill="#374151" radius={[4,4,0,0]} name="Total" />
        <Bar dataKey="completed" fill="#7c3aed" radius={[4,4,0,0]} name="Done"  />
      </BarChart>
    </ResponsiveContainer>
  )
}
import { useProgress } from '../hooks/useProgress'
import ProgressChart from '../components/ProgressChart'
import RevisionList from '../components/RevisionList'
import { CheckCircle, Clock, AlertTriangle, BookMarked, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { total, completed, pending, overdue, revision, percent } = useProgress()

  const stats = [
    { label: 'Total Tasks',  value: total,     icon: TrendingUp,   color: 'text-violet-400' },
    { label: 'Completed',    value: completed,  icon: CheckCircle,  color: 'text-green-400'  },
    { label: 'Pending',      value: pending,    icon: Clock,        color: 'text-blue-400'   },
    { label: 'Overdue',      value: overdue,    icon: AlertTriangle,color: 'text-red-400'    },
    { label: 'Need Revision',value: revision,   icon: BookMarked,   color: 'text-amber-400'  },
  ]

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm">Your study progress at a glance</p>
      </div>

      {/* Overall progress ring + stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-gray-900 rounded-xl p-4 border border-gray-800 flex flex-col gap-1">
            <Icon size={18} className={color} />
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-300 font-medium">Overall Completion</span>
          <span className="text-violet-400 font-bold">{percent}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full">
          <div
            className="h-3 bg-violet-600 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Chart + Revision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="font-semibold text-white mb-4">Tasks by Subject</h2>
          <ProgressChart />
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="font-semibold text-white mb-4">Needs Revision</h2>
          <RevisionList />
        </div>
      </div>
    </div>
  )
}
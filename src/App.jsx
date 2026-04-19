import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { StudyProvider } from './context/StudyContext'
import Dashboard from './pages/Dashboard'
import Subjects from './pages/Subjects'
import Tasks from './pages/Tasks'
import Revision from './pages/Revision'
import AITools from './pages/AITools'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { LayoutDashboard, BookOpen, CheckSquare, CalendarClock, Bot } from 'lucide-react'

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/subjects',  label: 'Subjects',  icon: BookOpen },
  { to: '/tasks',     label: 'Tasks',     icon: CheckSquare },
  { to: '/revision',  label: 'Revision',  icon: CalendarClock },
  { to: '/ai-tools',  label: 'AI Tools',  icon: Bot },
]

export default function App() {
  return (
    <StudyProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-950 text-white flex flex-col">
          {/* Top Nav */}
          <nav className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center gap-2 sticky top-0 z-50">
            <span className="text-violet-400 font-bold text-lg mr-4">Nodex</span>
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition
                  ${isActive ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`
                }
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Page Content */}
          <main className="flex-1 p-4 max-w-6xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/subjects"  element={<Subjects />} />
              <Route path="/tasks"     element={<Tasks />} />
              <Route path="/revision"  element={<Revision />} />
              <Route path="/ai-tools"  element={<AITools />} />
            </Routes>
          </main>
        </div>
        <ToastContainer theme="dark" position="bottom-right" />
      </BrowserRouter>
    </StudyProvider>
  )
}
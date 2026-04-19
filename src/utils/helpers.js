import { format, isPast, parseISO } from 'date-fns'

// date format
export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return format(parseISO(dateStr), 'MMM dd, yyyy')
}

// overdue date check
export function isOverdue(dateStr, status) {
  if (status === 'Completed') return false
  return isPast(parseISO(dateStr))
}

// colors for priority
export const priorityColor = {
  High:   'bg-red-500/20 text-red-400',
  Medium: 'bg-amber-500/20 text-amber-400',
  Low:    'bg-green-500/20 text-green-400',
}

// color for subject status
export const statusColor = {
  'Completed':      'bg-green-500/20 text-green-400',
  'In Progress':    'bg-blue-500/20 text-blue-400',
  'Not Started':    'bg-gray-500/20 text-gray-400',
  'Needs Revision': 'bg-amber-500/20 text-amber-400',
  'Pending':        'bg-gray-500/20 text-gray-400',
}

// subject colors (border colors)
export const subjectColorMap = {
  violet: 'border-violet-500',
  blue:   'border-blue-500',
  green:  'border-green-500',
  rose:   'border-rose-500',
  amber:  'border-amber-500',
}
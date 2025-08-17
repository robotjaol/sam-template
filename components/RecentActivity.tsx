'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, User, AlertCircle } from 'lucide-react'
import { format } from 'date-fns'

interface Activity {
  id: string
  type: 'absence' | 'attendance' | 'alert'
  student: string
  course: string
  timestamp: string
  status: 'pending' | 'approved' | 'rejected' | 'present' | 'absent'
  description: string
}

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'absence',
    student: 'John Doe',
    course: 'CS301',
    timestamp: new Date().toISOString(),
    status: 'pending',
    description: 'Submitted sick leave request'
  },
  {
    id: '2',
    type: 'attendance',
    student: 'Jane Smith',
    course: 'ME201',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'present',
    description: 'Marked present in class'
  },
  {
    id: '3',
    type: 'alert',
    student: 'Mike Johnson',
    course: 'EE401',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    status: 'absent',
    description: 'Exceeded absence limit'
  }
]

export default function RecentActivity() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'absence':
        return Calendar
      case 'attendance':
        return User
      case 'alert':
        return AlertCircle
      default:
        return Clock
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'text-green-600 bg-green-50'
      case 'absent':
        return 'text-red-600 bg-red-50'
      case 'pending':
        return 'text-yellow-600 bg-yellow-50'
      case 'approved':
        return 'text-blue-600 bg-blue-50'
      case 'rejected':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-industrial-900">Recent Activity</h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {mockActivities.map((activity, index) => {
          const Icon = getActivityIcon(activity.type)
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-industrial-50 transition-colors duration-200"
            >
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-industrial-900 truncate">
                    {activity.student}
                  </p>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </span>
                </div>
                <p className="text-sm text-industrial-600 mt-1">
                  {activity.description}
                </p>
                <div className="flex items-center mt-2 text-xs text-industrial-500">
                  <span>{activity.course}</span>
                  <span className="mx-2">•</span>
                  <span>{format(new Date(activity.timestamp), 'MMM d, h:mm a')}</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Bell, Settings, Send, Eye, Trash2, Plus, Filter } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import { format } from 'date-fns'

interface Alert {
  id: string
  type: 'high_absence' | 'consecutive_absence' | 'course_threshold' | 'custom'
  title: string
  description: string
  student_name?: string
  student_id?: string
  course?: string
  threshold_value?: number
  current_value?: number
  severity: 'low' | 'medium' | 'high' | 'critical'
  status: 'active' | 'acknowledged' | 'resolved'
  created_at: string
  acknowledged_at?: string
}

// Mock alert data
const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'high_absence',
    title: 'High Absence Rate Alert',
    description: 'Student has exceeded the maximum allowed absences for the semester',
    student_name: 'John Doe',
    student_id: '2024001',
    course: 'Database Systems (CS301)',
    threshold_value: 10,
    current_value: 12,
    severity: 'critical',
    status: 'active',
    created_at: '2024-02-15T10:30:00Z'
  },
  {
    id: '2',
    type: 'consecutive_absence',
    title: 'Consecutive Absence Alert',
    description: 'Student has been absent for 3 consecutive classes',
    student_name: 'Jane Smith',
    student_id: '2024002',
    course: 'Software Engineering (CS302)',
    threshold_value: 3,
    current_value: 3,
    severity: 'high',
    status: 'active',
    created_at: '2024-02-14T14:20:00Z'
  },
  {
    id: '3',
    type: 'course_threshold',
    title: 'Course Absence Threshold',
    description: 'Course has reached 20% absence rate threshold',
    course: 'Thermodynamics (ME201)',
    threshold_value: 20,
    current_value: 22,
    severity: 'medium',
    status: 'acknowledged',
    created_at: '2024-02-13T09:15:00Z',
    acknowledged_at: '2024-02-13T11:30:00Z'
  },
  {
    id: '4',
    type: 'high_absence',
    title: 'High Absence Rate Alert',
    description: 'Student approaching maximum absence limit',
    student_name: 'Mike Johnson',
    student_id: '2024003',
    course: 'Digital Signal Processing (EE401)',
    threshold_value: 10,
    current_value: 8,
    severity: 'medium',
    status: 'resolved',
    created_at: '2024-02-12T16:45:00Z'
  }
]

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [selectedSeverity, setSelectedSeverity] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [showSettings, setShowSettings] = useState(false)

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = selectedSeverity === 'all' || alert.severity === selectedSeverity
    const matchesStatus = selectedStatus === 'all' || alert.status === selectedStatus
    const matchesType = selectedType === 'all' || alert.type === selectedType
    
    return matchesSeverity && matchesStatus && matchesType
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'status-absent'
      case 'acknowledged':
        return 'bg-yellow-100 text-yellow-800'
      case 'resolved':
        return 'status-present'
      default:
        return 'status-pending'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-5 h-5 text-red-600" />
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />
      case 'medium':
        return <Bell className="w-5 h-5 text-yellow-600" />
      case 'low':
        return <Bell className="w-5 h-5 text-blue-600" />
      default:
        return <Bell className="w-5 h-5 text-gray-600" />
    }
  }

  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id 
        ? { ...alert, status: 'acknowledged' as const, acknowledged_at: new Date().toISOString() }
        : alert
    ))
  }

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, status: 'resolved' as const } : alert
    ))
  }

  const deleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id))
  }

  const stats = {
    total: alerts.length,
    active: alerts.filter(a => a.status === 'active').length,
    critical: alerts.filter(a => a.severity === 'critical').length,
    acknowledged: alerts.filter(a => a.status === 'acknowledged').length
  }

  return (
    <AuthGuard requireAdmin>
      <div className="min-h-screen bg-industrial-50">
        <Sidebar />
        
        <main className="ml-64 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Alert Management</h1>
                <p className="text-industrial-600">Monitor and manage attendance alerts and notifications</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowSettings(true)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </button>
                <button className="btn-primary flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Create Alert</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card bg-blue-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                  <p className="text-sm text-blue-600">Total Alerts</p>
                </div>
                <Bell className="w-8 h-8 text-blue-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-red-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-red-600">{stats.active}</p>
                  <p className="text-sm text-red-600">Active Alerts</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-orange-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-orange-600">{stats.critical}</p>
                  <p className="text-sm text-orange-600">Critical</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card bg-yellow-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{stats.acknowledged}</p>
                  <p className="text-sm text-yellow-600">Acknowledged</p>
                </div>
                <Eye className="w-8 h-8 text-yellow-600" />
              </div>
            </motion.div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-industrial-700 mb-1">Severity</label>
                <select
                  value={selectedSeverity}
                  onChange={(e) => setSelectedSeverity(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Severities</option>
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-industrial-700 mb-1">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="acknowledged">Acknowledged</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-industrial-700 mb-1">Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Types</option>
                  <option value="high_absence">High Absence</option>
                  <option value="consecutive_absence">Consecutive Absence</option>
                  <option value="course_threshold">Course Threshold</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Alerts List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            {filteredAlerts.length === 0 ? (
              <div className="card text-center py-12">
                <Bell className="w-16 h-16 text-industrial-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-industrial-900 mb-2">No alerts found</h3>
                <p className="text-industrial-600">Try adjusting your filter criteria</p>
              </div>
            ) : (
              filteredAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`card border-l-4 ${
                    alert.severity === 'critical' ? 'border-l-red-500' :
                    alert.severity === 'high' ? 'border-l-orange-500' :
                    alert.severity === 'medium' ? 'border-l-yellow-500' :
                    'border-l-blue-500'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex-shrink-0 mt-1">
                        {getSeverityIcon(alert.severity)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-industrial-900">{alert.title}</h3>
                          <span className={`status-badge ${getSeverityColor(alert.severity)}`}>
                            {alert.severity}
                          </span>
                          <span className={`status-badge ${getStatusColor(alert.status)}`}>
                            {alert.status}
                          </span>
                        </div>
                        
                        <p className="text-industrial-600 mb-3">{alert.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          {alert.student_name && (
                            <div>
                              <span className="font-medium text-industrial-700">Student:</span>
                              <p className="text-industrial-900">{alert.student_name} ({alert.student_id})</p>
                            </div>
                          )}
                          {alert.course && (
                            <div>
                              <span className="font-medium text-industrial-700">Course:</span>
                              <p className="text-industrial-900">{alert.course}</p>
                            </div>
                          )}
                          {alert.threshold_value && (
                            <div>
                              <span className="font-medium text-industrial-700">Threshold:</span>
                              <p className="text-industrial-900">
                                {alert.current_value} / {alert.threshold_value}
                              </p>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-industrial-200">
                          <div className="text-sm text-industrial-500">
                            Created: {format(new Date(alert.created_at), 'MMM d, yyyy h:mm a')}
                            {alert.acknowledged_at && (
                              <span className="ml-4">
                                Acknowledged: {format(new Date(alert.acknowledged_at), 'MMM d, yyyy h:mm a')}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      {alert.status === 'active' && (
                        <>
                          <button
                            onClick={() => acknowledgeAlert(alert.id)}
                            className="btn-secondary text-sm"
                          >
                            Acknowledge
                          </button>
                          <button
                            onClick={() => resolveAlert(alert.id)}
                            className="btn-primary text-sm"
                          >
                            Resolve
                          </button>
                        </>
                      )}
                      {alert.status === 'acknowledged' && (
                        <button
                          onClick={() => resolveAlert(alert.id)}
                          className="btn-primary text-sm"
                        >
                          Resolve
                        </button>
                      )}
                      <button
                        onClick={() => deleteAlert(alert.id)}
                        className="p-2 text-industrial-400 hover:text-red-600 transition-colors duration-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </main>
      </div>
    </AuthGuard>
  )
}
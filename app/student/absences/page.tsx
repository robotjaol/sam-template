'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Plus, Filter, FileText, CheckCircle, XCircle, Clock, Upload } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import LoadingSpinner from '@/components/LoadingSpinner'
import { format } from 'date-fns'
import { useAuth } from '@/contexts/AuthContext'
import { getStudentAbsences, getStudentCourses, getAbsenceTypes, createAbsence } from '@/lib/api'

interface StudentAbsence {
  id: string
  course_id: string
  absence_date: string
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  courses?: {
    course_name: string
    course_code: string
  }
  absence_types?: {
    name: string
  }
}

export default function StudentAbsencesPage() {
  const { user } = useAuth()
  const [absences, setAbsences] = useState<StudentAbsence[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [absenceTypes, setAbsenceTypes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [newRequest, setNewRequest] = useState({
    course_id: '',
    absence_date: '',
    reason: '',
    absence_type_id: '',
    documentation: null as File | null
  })

  useEffect(() => {
    loadData()
  }, [user])

  const loadData = async () => {
    if (!user?.profile?.student_id) return

    try {
      const [absencesData, coursesData, typesData] = await Promise.all([
        getStudentAbsences(user.profile.student_id),
        getStudentCourses(user.profile.student_id),
        getAbsenceTypes()
      ])
      
      setAbsences(absencesData)
      setCourses(coursesData)
      setAbsenceTypes(typesData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAbsences = absences.filter(absence => {
    return selectedStatus === 'all' || absence.status === selectedStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'status-present'
      case 'rejected':
        return 'status-absent'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'status-pending'
    }
  }

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!user?.profile?.student_id) return
    
    setSubmitting(true)
    
    try {
      const newAbsence = await createAbsence({
        student_id: user.profile.student_id,
        course_id: newRequest.course_id,
        absence_type_id: newRequest.absence_type_id,
        absence_date: newRequest.absence_date,
        reason: newRequest.reason
      })

      // Reload absences to get the new one with relations
      await loadData()
      
      setShowRequestModal(false)
      setNewRequest({
        course_id: '',
        absence_date: '',
        reason: '',
        absence_type_id: '',
        documentation: null
      })
    } catch (error) {
      console.error('Error submitting absence request:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const stats = {
    total: absences.length,
    pending: absences.filter(a => a.status === 'pending').length,
    approved: absences.filter(a => a.status === 'approved').length,
    rejected: absences.filter(a => a.status === 'rejected').length
  }

  return (
    <AuthGuard>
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">My Absences</h1>
                <p className="text-industrial-600">View and manage your absence requests</p>
              </div>
              <button
                onClick={() => setShowRequestModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Request Absence</span>
              </button>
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
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                <p className="text-sm text-blue-600">Total Requests</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-yellow-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                <p className="text-sm text-yellow-600">Pending</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-green-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
                <p className="text-sm text-green-600">Approved</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card bg-red-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
                <p className="text-sm text-red-600">Rejected</p>
              </div>
            </motion.div>
          </div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card mb-6"
          >
            <div className="flex items-center space-x-4">
              <Filter className="w-5 h-5 text-industrial-400" />
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-field max-w-xs"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </motion.div>

          {/* Absences List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            {loading ? (
              <div className="card text-center py-12">
                <LoadingSpinner />
              </div>
            ) : filteredAbsences.length === 0 ? (
              <div className="card text-center py-12">
                <Calendar className="w-16 h-16 text-industrial-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-industrial-900 mb-2">No absence requests found</h3>
                <p className="text-industrial-600">You haven't submitted any absence requests yet</p>
              </div>
            ) : (
              filteredAbsences.map((absence, index) => (
                <motion.div
                  key={absence.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="card"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(absence.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-industrial-900">
                            {absence.courses?.course_name} ({absence.courses?.course_code})
                          </h3>
                          <span className={`status-badge ${getStatusColor(absence.status)}`}>
                            {absence.status}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                          <div>
                            <span className="text-sm font-medium text-industrial-700">Absence Date:</span>
                            <p className="text-industrial-900">
                              {format(new Date(absence.absence_date), 'MMMM d, yyyy')}
                            </p>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-industrial-700">Type:</span>
                            <p className="text-industrial-900">{absence.absence_types?.name || 'Unknown'}</p>
                          </div>
                        </div>
                        
                        <div className="mb-3">
                          <span className="text-sm font-medium text-industrial-700">Reason:</span>
                          <p className="text-industrial-900">{absence.reason || 'No reason provided'}</p>
                        </div>
                        
                        <div className="text-sm text-industrial-500 pt-3 border-t border-industrial-200">
                          Submitted: {format(new Date(absence.created_at), 'MMM d, yyyy h:mm a')}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>

          {/* Request Absence Modal */}
          {showRequestModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowRequestModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-industrial-900">Request Absence</h3>
                  <button
                    onClick={() => setShowRequestModal(false)}
                    className="text-industrial-400 hover:text-industrial-600"
                  >
                    ×
                  </button>
                </div>
                
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Course
                    </label>
                    <select
                      value={newRequest.course_id}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, course_id: e.target.value }))}
                      className="input-field"
                      required
                    >
                      <option value="">Select a course</option>
                      {courses.map((enrollment) => (
                        <option key={enrollment.course_id} value={enrollment.course_id}>
                          {enrollment.courses?.course_name} ({enrollment.courses?.course_code})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Absence Date
                    </label>
                    <input
                      type="date"
                      value={newRequest.absence_date}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, absence_date: e.target.value }))}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Type
                    </label>
                    <select
                      value={newRequest.absence_type_id}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, absence_type_id: e.target.value }))}
                      className="input-field"
                      required
                    >
                      <option value="">Select absence type</option>
                      {absenceTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Reason
                    </label>
                    <textarea
                      value={newRequest.reason}
                      onChange={(e) => setNewRequest(prev => ({ ...prev, reason: e.target.value }))}
                      className="input-field"
                      rows={3}
                      placeholder="Please provide a detailed reason for your absence..."
                      required
                    />
                  </div>
                  
                  <div className="flex items-center space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowRequestModal(false)}
                      className="btn-secondary flex-1"
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary flex-1"
                      disabled={submitting}
                    >
                      {submitting ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
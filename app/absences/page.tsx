'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Plus, Filter, Search, CheckCircle, XCircle, Clock, FileText } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import LoadingSpinner from '@/components/LoadingSpinner'
import { format } from 'date-fns'
import { getAbsences, updateAbsenceStatus } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'

interface AbsenceRequest {
  id: string
  student_id: string
  course_id: string
  absence_date: string
  reason: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  students?: {
    first_name: string
    last_name: string
    student_id: string
  }
  courses?: {
    course_name: string
    course_code: string
  }
  absence_types?: {
    name: string
  }
}

export default function AbsencesPage() {
  const { user } = useAuth()
  const [absences, setAbsences] = useState<AbsenceRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [selectedAbsence, setSelectedAbsence] = useState<AbsenceRequest | null>(null)

  useEffect(() => {
    loadAbsences()
  }, [])

  const loadAbsences = async () => {
    try {
      const data = await getAbsences()
      setAbsences(data)
    } catch (error) {
      console.error('Error loading absences:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredAbsences = absences.filter(absence => {
    const studentName = `${absence.students?.first_name || ''} ${absence.students?.last_name || ''}`.toLowerCase()
    const courseName = `${absence.courses?.course_name || ''} ${absence.courses?.course_code || ''}`.toLowerCase()
    
    const matchesSearch = 
      studentName.includes(searchTerm.toLowerCase()) ||
      (absence.students?.student_id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      courseName.includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || absence.status === selectedStatus
    const matchesType = selectedType === 'all' || absence.absence_types?.name === selectedType
    
    return matchesSearch && matchesStatus && matchesType
  })

  const types = [...new Set(absences.map(a => a.absence_types?.name).filter(Boolean))]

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

  const handleApprove = async (id: string) => {
    try {
      await updateAbsenceStatus(id, 'approved', user?.profile?.first_name + ' ' + user?.profile?.last_name)
      setAbsences(prev => prev.map(absence => 
        absence.id === id ? { ...absence, status: 'approved' as const } : absence
      ))
    } catch (error) {
      console.error('Error approving absence:', error)
    }
  }

  const handleReject = async (id: string) => {
    try {
      await updateAbsenceStatus(id, 'rejected', user?.profile?.first_name + ' ' + user?.profile?.last_name)
      setAbsences(prev => prev.map(absence => 
        absence.id === id ? { ...absence, status: 'rejected' as const } : absence
      ))
    } catch (error) {
      console.error('Error rejecting absence:', error)
    }
  }

  const stats = {
    total: absences.length,
    pending: absences.filter(a => a.status === 'pending').length,
    approved: absences.filter(a => a.status === 'approved').length,
    rejected: absences.filter(a => a.status === 'rejected').length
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Absence Management</h1>
                <p className="text-industrial-600">Review and manage student absence requests</p>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Absence</span>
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

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-industrial-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search absences..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Types</option>
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Absences Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-industrial-200">
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Student</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Course</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Absence Date</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <LoadingSpinner />
                      </td>
                    </tr>
                  ) : filteredAbsences.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <Calendar className="w-12 h-12 text-industrial-300 mx-auto mb-2" />
                        <p className="text-industrial-500">No absence requests found</p>
                      </td>
                    </tr>
                  ) : (
                    filteredAbsences.map((absence, index) => (
                      <motion.tr
                        key={absence.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-industrial-100 hover:bg-industrial-50 transition-colors duration-200"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                              <span className="text-primary-600 text-sm font-medium">
                                {(absence.students?.first_name?.[0] || '') + (absence.students?.last_name?.[0] || '')}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-industrial-900">
                                {absence.students?.first_name} {absence.students?.last_name}
                              </p>
                              <p className="text-sm text-industrial-500">{absence.students?.student_id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-industrial-600">
                          {absence.courses?.course_name} ({absence.courses?.course_code})
                        </td>
                        <td className="py-3 px-4 text-industrial-600">
                          {format(new Date(absence.absence_date), 'MMM d, yyyy')}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-industrial-100 text-industrial-700">
                            {absence.absence_types?.name || 'Unknown'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(absence.status)}
                            <span className={`status-badge ${getStatusColor(absence.status)}`}>
                              {absence.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => setSelectedAbsence(absence)}
                              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                            >
                              View
                            </button>
                            {absence.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApprove(absence.id)}
                                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleReject(absence.id)}
                                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                                >
                                  Reject
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Absence Detail Modal */}
          {selectedAbsence && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedAbsence(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-industrial-900">Absence Details</h3>
                  <button
                    onClick={() => setSelectedAbsence(null)}
                    className="text-industrial-400 hover:text-industrial-600"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Student</label>
                    <p className="text-industrial-900">
                      {selectedAbsence.students?.first_name} {selectedAbsence.students?.last_name}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Course</label>
                    <p className="text-industrial-900">
                      {selectedAbsence.courses?.course_name} ({selectedAbsence.courses?.course_code})
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Absence Date</label>
                    <p className="text-industrial-900">
                      {format(new Date(selectedAbsence.absence_date), 'MMMM d, yyyy')}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Reason</label>
                    <p className="text-industrial-900">{selectedAbsence.reason || 'No reason provided'}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Type</label>
                    <p className="text-industrial-900">{selectedAbsence.absence_types?.name || 'Unknown'}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-industrial-700">Submitted</label>
                    <p className="text-industrial-900">
                      {format(new Date(selectedAbsence.created_at), 'MMMM d, yyyy')}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-4">
                    {getStatusIcon(selectedAbsence.status)}
                    <span className={`status-badge ${getStatusColor(selectedAbsence.status)}`}>
                      {selectedAbsence.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
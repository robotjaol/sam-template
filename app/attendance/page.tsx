'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Users, CheckCircle, XCircle, Clock, Filter, Download } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import { format } from 'date-fns'

interface AttendanceRecord {
  id: string
  student_name: string
  student_id: string
  course: string
  date: string
  status: 'present' | 'absent' | 'late' | 'excused'
  check_in_time?: string
}

// Mock data for demonstration
const mockAttendanceData: AttendanceRecord[] = [
  {
    id: '1',
    student_name: 'John Doe',
    student_id: '2024001',
    course: 'Database Systems (CS301)',
    date: '2024-02-15',
    status: 'present',
    check_in_time: '08:30'
  },
  {
    id: '2',
    student_name: 'Jane Smith',
    student_id: '2024002',
    course: 'Database Systems (CS301)',
    date: '2024-02-15',
    status: 'late',
    check_in_time: '08:45'
  },
  {
    id: '3',
    student_name: 'Mike Johnson',
    student_id: '2024003',
    course: 'Database Systems (CS301)',
    date: '2024-02-15',
    status: 'absent'
  },
  {
    id: '4',
    student_name: 'Sarah Williams',
    student_id: '2024004',
    course: 'Software Engineering (CS302)',
    date: '2024-02-15',
    status: 'excused'
  }
]

export default function AttendancePage() {
  const [attendanceData, setAttendanceData] = useState<AttendanceRecord[]>(mockAttendanceData)
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')

  const courses = [...new Set(attendanceData.map(record => record.course))]
  
  const filteredData = attendanceData.filter(record => {
    const matchesDate = record.date === selectedDate
    const matchesCourse = selectedCourse === 'all' || record.course === selectedCourse
    const matchesStatus = selectedStatus === 'all' || record.status === selectedStatus
    
    return matchesDate && matchesCourse && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'absent':
        return <XCircle className="w-5 h-5 text-red-600" />
      case 'late':
        return <Clock className="w-5 h-5 text-yellow-600" />
      case 'excused':
        return <CheckCircle className="w-5 h-5 text-blue-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'status-present'
      case 'absent':
        return 'status-absent'
      case 'late':
        return 'bg-yellow-100 text-yellow-800'
      case 'excused':
        return 'status-excused'
      default:
        return 'status-pending'
    }
  }

  const stats = {
    total: filteredData.length,
    present: filteredData.filter(r => r.status === 'present').length,
    absent: filteredData.filter(r => r.status === 'absent').length,
    late: filteredData.filter(r => r.status === 'late').length,
    excused: filteredData.filter(r => r.status === 'excused').length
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Attendance Management</h1>
                <p className="text-industrial-600">Track and manage daily student attendance</p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="btn-secondary flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
                <button className="btn-primary flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Mark Attendance</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card bg-blue-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                <p className="text-sm text-blue-600">Total Students</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-green-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{stats.present}</p>
                <p className="text-sm text-green-600">Present</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-red-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
                <p className="text-sm text-red-600">Absent</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card bg-yellow-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{stats.late}</p>
                <p className="text-sm text-yellow-600">Late</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card bg-purple-50 border-0"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{stats.excused}</p>
                <p className="text-sm text-purple-600">Excused</p>
              </div>
            </motion.div>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div>
                <label className="block text-sm font-medium text-industrial-700 mb-1">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-industrial-700 mb-1">Course</label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Courses</option>
                  {courses.map(course => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-industrial-700 mb-1">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="excused">Excused</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Attendance Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-industrial-900">
                Attendance Records - {format(new Date(selectedDate), 'MMMM d, yyyy')}
              </h3>
              <span className="text-sm text-industrial-500">
                {filteredData.length} records
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-industrial-200">
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Student</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Student ID</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Course</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Check-in Time</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <Calendar className="w-12 h-12 text-industrial-300 mx-auto mb-2" />
                        <p className="text-industrial-500">No attendance records found for selected filters</p>
                      </td>
                    </tr>
                  ) : (
                    filteredData.map((record, index) => (
                      <motion.tr
                        key={record.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-industrial-100 hover:bg-industrial-50 transition-colors duration-200"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                              <span className="text-primary-600 text-sm font-medium">
                                {record.student_name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span className="font-medium text-industrial-900">{record.student_name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-industrial-600">{record.student_id}</td>
                        <td className="py-3 px-4 text-industrial-600">{record.course}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(record.status)}
                            <span className={`status-badge ${getStatusColor(record.status)}`}>
                              {record.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-industrial-600">
                          {record.check_in_time || '-'}
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                            Edit
                          </button>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </main>
      </div>
    </AuthGuard>
  )
}
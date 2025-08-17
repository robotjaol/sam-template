'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Filter, MoreVertical, Edit, Trash2, Eye, Users } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import { supabase, Student } from '@/lib/supabase'

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setStudents(data || [])
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.student_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = selectedDepartment === 'all' || student.department === selectedDepartment
    
    return matchesSearch && matchesDepartment
  })

  const departments = [...new Set(students.map(s => s.department))]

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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Students</h1>
                <p className="text-industrial-600">Manage student records and information</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Student</span>
              </button>
            </div>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-industrial-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <button className="btn-secondary flex items-center space-x-2">
                  <Filter className="w-4 h-4" />
                  <span>Filter</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Students Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-industrial-200">
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Student</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Student ID</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Department</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Year</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-industrial-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <div className="flex items-center justify-center">
                          <motion.div
                            className="w-6 h-6 border-2 border-primary-200 border-t-primary-600 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          <span className="ml-2 text-industrial-600">Loading students...</span>
                        </div>
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8">
                        <Users className="w-12 h-12 text-industrial-300 mx-auto mb-2" />
                        <p className="text-industrial-500">No students found</p>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student, index) => (
                      <motion.tr
                        key={student.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-industrial-100 hover:bg-industrial-50 transition-colors duration-200"
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                              <span className="text-primary-600 font-medium">
                                {student.first_name[0]}{student.last_name[0]}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-industrial-900">
                                {student.first_name} {student.last_name}
                              </p>
                              <p className="text-sm text-industrial-500">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-industrial-900">{student.student_id}</td>
                        <td className="py-3 px-4 text-industrial-600">{student.department}</td>
                        <td className="py-3 px-4 text-industrial-600">Year {student.year_level}</td>
                        <td className="py-3 px-4">
                          <span className={`status-badge ${
                            student.status === 'active' ? 'status-present' :
                            student.status === 'inactive' ? 'status-absent' :
                            'status-pending'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button className="p-1 text-industrial-400 hover:text-primary-600 transition-colors duration-200">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-industrial-400 hover:text-yellow-600 transition-colors duration-200">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-industrial-400 hover:text-red-600 transition-colors duration-200">
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-industrial-400 hover:text-industrial-600 transition-colors duration-200">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Pagination */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-between mt-6"
          >
            <p className="text-sm text-industrial-600">
              Showing {filteredStudents.length} of {students.length} students
            </p>
            <div className="flex items-center space-x-2">
              <button className="btn-secondary">Previous</button>
              <button className="btn-secondary">Next</button>
            </div>
          </motion.div>
        </main>
      </div>
    </AuthGuard>
  )
}
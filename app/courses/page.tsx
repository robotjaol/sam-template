'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Plus, Search, Users, Calendar, Clock, Edit, Trash2, Eye } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import LoadingSpinner from '@/components/LoadingSpinner'
import { Course } from '@/lib/supabase'
import { getCourses } from '@/lib/api'

interface CourseWithStats extends Course {
  enrolled_students?: number
  attendance_rate?: number
  total_absences?: number
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseWithStats[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [selectedSemester, setSelectedSemester] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    loadCourses()
  }, [])

  const loadCourses = async () => {
    try {
      const data = await getCourses()
      // Add mock stats for now since we don't have enrollment/attendance data yet
      const coursesWithStats = data.map(course => ({
        ...course,
        enrolled_students: Math.floor(Math.random() * 50) + 20,
        attendance_rate: Math.floor(Math.random() * 20) + 80,
        total_absences: Math.floor(Math.random() * 30) + 10
      }))
      setCourses(coursesWithStats)
    } catch (error) {
      console.error('Error loading courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const departments = [...new Set(courses.map(course => course.department))]
  const semesters = [...new Set(courses.map(course => course.semester))]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = 
      course.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (course.instructor_name && course.instructor_name.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesDepartment = selectedDepartment === 'all' || course.department === selectedDepartment
    const matchesSemester = selectedSemester === 'all' || course.semester === selectedSemester
    
    return matchesSearch && matchesDepartment && matchesSemester
  })

  const totalStats = {
    totalCourses: courses.length,
    totalStudents: courses.reduce((sum, course) => sum + (course.enrolled_students || 0), 0),
    avgAttendance: courses.reduce((sum, course) => sum + (course.attendance_rate || 0), 0) / courses.length,
    totalAbsences: courses.reduce((sum, course) => sum + (course.total_absences || 0), 0)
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Course Management</h1>
                <p className="text-industrial-600">Manage courses and track attendance statistics</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Course</span>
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-blue-600">{totalStats.totalCourses}</p>
                  <p className="text-sm text-blue-600">Total Courses</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-green-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-green-600">{totalStats.totalStudents}</p>
                  <p className="text-sm text-green-600">Enrolled Students</p>
                </div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-purple-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-purple-600">{totalStats.avgAttendance.toFixed(1)}%</p>
                  <p className="text-sm text-purple-600">Avg Attendance</p>
                </div>
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card bg-red-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-red-600">{totalStats.totalAbsences}</p>
                  <p className="text-sm text-red-600">Total Absences</p>
                </div>
                <Clock className="w-8 h-8 text-red-600" />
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
                    placeholder="Search courses..."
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
                <select
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Semesters</option>
                  {semesters.map(semester => (
                    <option key={semester} value={semester}>{semester}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Courses Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {loading ? (
              <div className="col-span-full flex justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-industrial-900">{course.course_code}</h3>
                      <p className="text-sm text-industrial-500">{course.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button className="p-1 text-industrial-400 hover:text-blue-600 transition-colors duration-200">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-industrial-400 hover:text-yellow-600 transition-colors duration-200">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-industrial-400 hover:text-red-600 transition-colors duration-200">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h4 className="font-medium text-industrial-900 mb-2">{course.course_name}</h4>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Instructor:</span>
                    <span className="text-industrial-900">{course.instructor_name}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Credits:</span>
                    <span className="text-industrial-900">{course.credits}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Semester:</span>
                    <span className="text-industrial-900">{course.semester} {course.academic_year}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-industrial-200">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-primary-600">{course.enrolled_students}</p>
                    <p className="text-xs text-industrial-500">Students</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">{course.attendance_rate}%</p>
                    <p className="text-xs text-industrial-500">Attendance</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-red-600">{course.total_absences}</p>
                    <p className="text-xs text-industrial-500">Absences</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <BookOpen className="w-16 h-16 text-industrial-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-industrial-900 mb-2">No courses found</h3>
              <p className="text-industrial-600">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
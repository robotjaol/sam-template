'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calendar, Users, Clock, TrendingUp, BarChart3 } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import { useAuth } from '@/contexts/AuthContext'

interface StudentCourse {
  id: string
  course_code: string
  course_name: string
  instructor: string
  credits: number
  schedule: string
  room: string
  attendance_rate: number
  total_classes: number
  attended_classes: number
  absences: number
  excused_absences: number
  last_attendance: string
}

// Mock data for student courses
const mockStudentCourses: StudentCourse[] = [
  {
    id: '1',
    course_code: 'CS301',
    course_name: 'Database Systems',
    instructor: 'Dr. Anderson',
    credits: 3,
    schedule: 'MWF 9:00-10:00 AM',
    room: 'Room 201',
    attendance_rate: 95.2,
    total_classes: 42,
    attended_classes: 40,
    absences: 2,
    excused_absences: 2,
    last_attendance: '2024-02-14'
  },
  {
    id: '2',
    course_code: 'CS302',
    course_name: 'Software Engineering',
    instructor: 'Prof. Johnson',
    credits: 4,
    schedule: 'TTh 2:00-3:30 PM',
    room: 'Room 305',
    attendance_rate: 88.1,
    total_classes: 28,
    attended_classes: 25,
    absences: 3,
    excused_absences: 2,
    last_attendance: '2024-02-13'
  },
  {
    id: '3',
    course_code: 'CS201',
    course_name: 'Data Structures',
    instructor: 'Dr. Smith',
    credits: 3,
    schedule: 'MWF 11:00-12:00 PM',
    room: 'Room 150',
    attendance_rate: 92.3,
    total_classes: 39,
    attended_classes: 36,
    absences: 3,
    excused_absences: 3,
    last_attendance: '2024-02-14'
  },
  {
    id: '4',
    course_code: 'MATH301',
    course_name: 'Discrete Mathematics',
    instructor: 'Prof. Wilson',
    credits: 3,
    schedule: 'TTh 10:00-11:30 AM',
    room: 'Room 120',
    attendance_rate: 96.7,
    total_classes: 30,
    attended_classes: 29,
    absences: 1,
    excused_absences: 1,
    last_attendance: '2024-02-13'
  }
]

export default function StudentCoursesPage() {
  const { user } = useAuth()
  const [courses] = useState<StudentCourse[]>(mockStudentCourses)
  const [selectedCourse, setSelectedCourse] = useState<StudentCourse | null>(null)

  const getAttendanceColor = (rate: number) => {
    if (rate >= 95) return 'text-green-600'
    if (rate >= 85) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getAttendanceBgColor = (rate: number) => {
    if (rate >= 95) return 'bg-green-50'
    if (rate >= 85) return 'bg-yellow-50'
    return 'bg-red-50'
  }

  const totalStats = {
    totalCourses: courses.length,
    totalCredits: courses.reduce((sum, course) => sum + course.credits, 0),
    overallAttendance: courses.reduce((sum, course) => sum + course.attendance_rate, 0) / courses.length,
    totalAbsences: courses.reduce((sum, course) => sum + course.absences, 0)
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">My Courses</h1>
                <p className="text-industrial-600">View your enrolled courses and attendance records</p>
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
                  <p className="text-2xl font-bold text-blue-600">{totalStats.totalCourses}</p>
                  <p className="text-sm text-blue-600">Enrolled Courses</p>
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
                  <p className="text-2xl font-bold text-green-600">{totalStats.totalCredits}</p>
                  <p className="text-sm text-green-600">Total Credits</p>
                </div>
                <BarChart3 className="w-8 h-8 text-green-600" />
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
                  <p className="text-2xl font-bold text-purple-600">{totalStats.overallAttendance.toFixed(1)}%</p>
                  <p className="text-sm text-purple-600">Overall Attendance</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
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
                <Calendar className="w-8 h-8 text-red-600" />
              </div>
            </motion.div>
          </div>

          {/* Courses Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`card-hover cursor-pointer ${getAttendanceBgColor(course.attendance_rate)}`}
                onClick={() => setSelectedCourse(course)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-industrial-900">{course.course_code}</h3>
                      <p className="text-sm text-industrial-500">{course.credits} Credits</p>
                    </div>
                  </div>
                  <div className={`text-right ${getAttendanceColor(course.attendance_rate)}`}>
                    <p className="text-2xl font-bold">{course.attendance_rate}%</p>
                    <p className="text-xs">Attendance</p>
                  </div>
                </div>

                <h4 className="font-medium text-industrial-900 mb-2">{course.course_name}</h4>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Instructor:</span>
                    <span className="text-industrial-900">{course.instructor}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Schedule:</span>
                    <span className="text-industrial-900">{course.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-industrial-600">Room:</span>
                    <span className="text-industrial-900">{course.room}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-industrial-200">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">{course.attended_classes}</p>
                    <p className="text-xs text-industrial-500">Attended</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-red-600">{course.absences}</p>
                    <p className="text-xs text-industrial-500">Absences</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-blue-600">{course.total_classes}</p>
                    <p className="text-xs text-industrial-500">Total Classes</p>
                  </div>
                </div>

                {/* Attendance Progress Bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-industrial-600">Progress</span>
                    <span className="text-industrial-900">{course.attended_classes}/{course.total_classes}</span>
                  </div>
                  <div className="w-full bg-industrial-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        course.attendance_rate >= 95 ? 'bg-green-500' :
                        course.attendance_rate >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(course.attended_classes / course.total_classes) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Course Detail Modal */}
          {selectedCourse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedCourse(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-industrial-900">
                      {selectedCourse.course_name}
                    </h3>
                    <p className="text-industrial-600">{selectedCourse.course_code}</p>
                  </div>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="text-industrial-400 hover:text-industrial-600 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-industrial-900 mb-2">Course Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Instructor:</span>
                          <span className="text-industrial-900">{selectedCourse.instructor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Credits:</span>
                          <span className="text-industrial-900">{selectedCourse.credits}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Schedule:</span>
                          <span className="text-industrial-900">{selectedCourse.schedule}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Room:</span>
                          <span className="text-industrial-900">{selectedCourse.room}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-industrial-900 mb-2">Attendance Summary</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Attendance Rate:</span>
                          <span className={`font-semibold ${getAttendanceColor(selectedCourse.attendance_rate)}`}>
                            {selectedCourse.attendance_rate}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Classes Attended:</span>
                          <span className="text-industrial-900">{selectedCourse.attended_classes}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Total Classes:</span>
                          <span className="text-industrial-900">{selectedCourse.total_classes}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Total Absences:</span>
                          <span className="text-red-600">{selectedCourse.absences}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-industrial-600">Excused Absences:</span>
                          <span className="text-green-600">{selectedCourse.excused_absences}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Attendance Progress */}
                <div className="mb-6">
                  <h4 className="font-medium text-industrial-900 mb-3">Attendance Progress</h4>
                  <div className="bg-industrial-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-industrial-600">Overall Progress</span>
                      <span className="text-sm font-medium text-industrial-900">
                        {selectedCourse.attended_classes} / {selectedCourse.total_classes} classes
                      </span>
                    </div>
                    <div className="w-full bg-industrial-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${
                          selectedCourse.attendance_rate >= 95 ? 'bg-green-500' :
                          selectedCourse.attendance_rate >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(selectedCourse.attended_classes / selectedCourse.total_classes) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-industrial-200">
                  <p className="text-sm text-industrial-500">
                    Last attendance: {new Date(selectedCourse.last_attendance).toLocaleDateString()}
                  </p>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="btn-primary"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </main>
      </div>
    </AuthGuard>
  )
}
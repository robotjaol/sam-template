'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, AlertCircle, CheckCircle, BookOpen, TrendingDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import StatCard from '@/components/StatCard'
import DashboardChart from '@/components/DashboardChart'
import AuthGuard from '@/components/AuthGuard'
import LoadingSpinner from '@/components/LoadingSpinner'
import { useAuth } from '@/contexts/AuthContext'
import { getStudentDashboardData, getStudentAbsences } from '@/lib/api'

export default function StudentDashboard() {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState<any>(null)
  const [recentAbsences, setRecentAbsences] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStudentData() {
      if (!user?.id) return

      try {
        const [dashData, absencesData] = await Promise.all([
          getStudentDashboardData(user.id),
          getStudentAbsences(user.profile?.student_id || '')
        ])
        
        setDashboardData(dashData)
        setRecentAbsences(absencesData?.slice(0, 3) || [])
      } catch (error) {
        console.error('Error loading student data:', error)
        // Set fallback data
        setDashboardData({
          student_info: null,
          absence_summary: {
            total_absences: 0,
            excused_absences: 0,
            unexcused_absences: 0,
            pending_requests: 0
          },
          courses: []
        })
        setRecentAbsences([])
      } finally {
        setLoading(false)
      }
    }

    loadStudentData()
  }, [user])

  if (loading) {
    return <LoadingSpinner />
  }

  const attendanceRate = dashboardData?.absence_summary?.total_absences > 0 
    ? ((1 - dashboardData.absence_summary.total_absences / 100) * 100).toFixed(1)
    : "100.0"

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
            <h1 className="text-3xl font-bold text-industrial-900 mb-2">
              Welcome back, {user?.profile?.first_name}!
            </h1>
            <p className="text-industrial-600">
              Track your attendance and manage your absence requests
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Absences"
              value={dashboardData?.absence_summary?.total_absences?.toString() || "0"}
              change="This semester"
              changeType="neutral"
              icon={Calendar}
              color="blue"
              index={0}
            />
            <StatCard
              title="Excused Absences"
              value={dashboardData?.absence_summary?.excused_absences?.toString() || "0"}
              change={`${dashboardData?.absence_summary?.total_absences > 0 ? 
                ((dashboardData.absence_summary.excused_absences / dashboardData.absence_summary.total_absences) * 100).toFixed(1) : 0}% of total`}
              changeType="increase"
              icon={CheckCircle}
              color="green"
              index={1}
            />
            <StatCard
              title="Pending Requests"
              value={dashboardData?.absence_summary?.pending_requests?.toString() || "0"}
              change="Awaiting approval"
              changeType="neutral"
              icon={Clock}
              color="yellow"
              index={2}
            />
            <StatCard
              title="Attendance Rate"
              value={`${attendanceRate}%`}
              change="Estimated rate"
              changeType="increase"
              icon={TrendingDown}
              color="purple"
              index={3}
            />
          </div>

          {/* Charts and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-industrial-900 mb-4">Absence Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-blue-800 font-medium">Total Absences</span>
                  <span className="text-blue-600 text-lg font-bold">
                    {dashboardData?.absence_summary?.total_absences || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-green-800 font-medium">Excused</span>
                  <span className="text-green-600 text-lg font-bold">
                    {dashboardData?.absence_summary?.excused_absences || 0}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-red-800 font-medium">Unexcused</span>
                  <span className="text-red-600 text-lg font-bold">
                    {dashboardData?.absence_summary?.unexcused_absences || 0}
                  </span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-industrial-900 mb-4">Recent Absences</h3>
              <div className="space-y-4">
                {recentAbsences.length > 0 ? recentAbsences.map((absence, index) => (
                  <motion.div
                    key={absence.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-industrial-50 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-industrial-900 truncate">
                          {absence.courses?.course_name || 'Unknown Course'}
                        </p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          absence.status === 'approved' 
                            ? 'bg-green-100 text-green-800'
                            : absence.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {absence.status}
                        </span>
                      </div>
                      <p className="text-sm text-industrial-600 mt-1">
                        {absence.reason || 'No reason provided'}
                      </p>
                      <p className="text-xs text-industrial-500 mt-1">
                        {new Date(absence.absence_date).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                )) : (
                  <div className="text-center py-8 text-industrial-500">
                    <Calendar className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No absences recorded yet</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Course Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card mb-8"
          >
            <h3 className="text-lg font-semibold text-industrial-900 mb-4">Enrolled Courses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashboardData?.courses?.length > 0 ? dashboardData.courses.map((course: any, index: number) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-industrial-50 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-industrial-900">{course.course_name}</h4>
                    <span className="text-sm text-industrial-500">{course.course_code}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-industrial-600">{course.department}</p>
                      <p className="text-xs text-industrial-500">{course.credits} Credits</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-industrial-600">{course.semester}</p>
                      <p className="text-xs text-industrial-500">{course.academic_year}</p>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-8 text-industrial-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No courses enrolled yet</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-industrial-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center space-x-3 p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors duration-200">
                <Calendar className="w-6 h-6 text-primary-600" />
                <div className="text-left">
                  <p className="font-medium text-primary-900">Request Absence</p>
                  <p className="text-sm text-primary-600">Submit a new absence request</p>
                </div>
              </button>
              <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200">
                <BookOpen className="w-6 h-6 text-green-600" />
                <div className="text-left">
                  <p className="font-medium text-green-900">View Courses</p>
                  <p className="text-sm text-green-600">Check your enrolled courses</p>
                </div>
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </AuthGuard>
  )
}
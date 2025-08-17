'use client'

import { motion } from 'framer-motion'
import { Users, Calendar, AlertTriangle, TrendingUp, BookOpen, UserCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import StatCard from '@/components/StatCard'
import DashboardChart from '@/components/DashboardChart'
import RecentActivity from '@/components/RecentActivity'
import AuthGuard from '@/components/AuthGuard'
import { getAdminDashboardStats, getDepartmentStats } from '@/lib/api'
import LoadingSpinner from '@/components/LoadingSpinner'

export default function Dashboard() {
  return (
    <AuthGuard requireAdmin>
      <DashboardContent />
    </AuthGuard>
  )
}

function DashboardContent() {
  const [stats, setStats] = useState<any>(null)
  const [departmentData, setDepartmentData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [statsData, deptData] = await Promise.all([
          getAdminDashboardStats(),
          getDepartmentStats()
        ])
        
        setStats(statsData)
        setDepartmentData(deptData.map((dept: any) => ({
          name: dept.department,
          value: dept.total_absences,
          excused: dept.total_absences - dept.unexcused_absences,
          unexcused: dept.unexcused_absences
        })))
      } catch (error) {
        console.error('Error loading dashboard data:', error)
        // Set fallback data
        setStats({
          total_students: 0,
          total_courses: 0,
          todays_absences: 0,
          pending_requests: 0,
          attendance_rate: 0
        })
        setDepartmentData([])
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }
  return (
    <div className="min-h-screen bg-industrial-50">
      <Sidebar />
      
      <main className="ml-64 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-industrial-900 mb-2">
            Student Absence Dashboard
          </h1>
          <p className="text-industrial-600">
            Monitor and manage student attendance across all departments
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Students"
            value={stats?.total_students?.toString() || "0"}
            change="Active students"
            changeType="neutral"
            icon={Users}
            color="blue"
            index={0}
          />
          <StatCard
            title="Today's Absences"
            value={stats?.todays_absences?.toString() || "0"}
            change="Today"
            changeType="neutral"
            icon={Calendar}
            color="red"
            index={1}
          />
          <StatCard
            title="Pending Requests"
            value={stats?.pending_requests?.toString() || "0"}
            change="Awaiting approval"
            changeType="neutral"
            icon={AlertTriangle}
            color="yellow"
            index={2}
          />
          <StatCard
            title="Attendance Rate"
            value={`${stats?.attendance_rate?.toFixed(1) || "0"}%`}
            change="Overall rate"
            changeType="increase"
            icon={TrendingUp}
            color="green"
            index={3}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <DashboardChart
            title="Absences by Department"
            data={departmentData}
            type="bar"
            color="#0ea5e9"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="card"
          >
            <h3 className="text-lg font-semibold text-industrial-900 mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-800 font-medium">Database Connection</span>
                </div>
                <span className="text-green-600 text-sm">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-green-800 font-medium">Authentication</span>
                </div>
                <span className="text-green-600 text-sm">Supabase</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-800 font-medium">Total Courses</span>
                </div>
                <span className="text-blue-600 text-sm">{stats?.total_courses || 0}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-industrial-900 mb-4">
                Department Overview
              </h3>
              <div className="space-y-4">
                {departmentData.map((dept, index) => (
                  <motion.div
                    key={dept.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-industrial-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-industrial-900">{dept.name}</p>
                        <p className="text-sm text-industrial-600">
                          {dept.excused} excused, {dept.unexcused} unexcused
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-industrial-900">{dept.value}</p>
                      <p className="text-sm text-industrial-500">total absences</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
          <RecentActivity />
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 card"
        >
          <h3 className="text-lg font-semibold text-industrial-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center space-x-3 p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors duration-200">
              <UserCheck className="w-6 h-6 text-primary-600" />
              <div className="text-left">
                <p className="font-medium text-primary-900">Mark Attendance</p>
                <p className="text-sm text-primary-600">Record today's attendance</p>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors duration-200">
              <Calendar className="w-6 h-6 text-green-600" />
              <div className="text-left">
                <p className="font-medium text-green-900">Review Requests</p>
                <p className="text-sm text-green-600">Approve absence requests</p>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors duration-200">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
              <div className="text-left">
                <p className="font-medium text-yellow-900">Send Alerts</p>
                <p className="text-sm text-yellow-600">Notify high absence students</p>
              </div>
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
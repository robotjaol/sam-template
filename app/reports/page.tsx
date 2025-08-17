'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Download, Calendar, Filter, TrendingUp, Users, BookOpen, AlertTriangle } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import DashboardChart from '@/components/DashboardChart'
import { format } from 'date-fns'

// Mock data for reports
const departmentAbsenceData = [
  { name: 'Computer Science', value: 145, excused: 98, unexcused: 47 },
  { name: 'Mechanical Eng', value: 132, excused: 89, unexcused: 43 },
  { name: 'Electrical Eng', value: 118, excused: 82, unexcused: 36 },
  { name: 'Civil Eng', value: 95, excused: 67, unexcused: 28 },
  { name: 'Chemical Eng', value: 87, excused: 61, unexcused: 26 }
]

const monthlyTrendData = [
  { name: 'Jan', value: 89 },
  { name: 'Feb', value: 112 },
  { name: 'Mar', value: 98 },
  { name: 'Apr', value: 134 },
  { name: 'May', value: 156 },
  { name: 'Jun', value: 142 }
]

const topAbsentStudents = [
  { name: 'John Doe', id: '2024001', department: 'Computer Science', absences: 12, excused: 8 },
  { name: 'Jane Smith', id: '2024002', department: 'Mechanical Eng', absences: 11, excused: 6 },
  { name: 'Mike Johnson', id: '2024003', department: 'Electrical Eng', absences: 10, excused: 7 },
  { name: 'Sarah Williams', id: '2024004', department: 'Civil Eng', absences: 9, excused: 5 },
  { name: 'David Brown', id: '2024005', department: 'Chemical Eng', absences: 8, excused: 6 }
]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('semester')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [reportType, setReportType] = useState('overview')

  const generateReport = () => {
    // Mock report generation
    console.log('Generating report...', { selectedPeriod, selectedDepartment, reportType })
  }

  const exportReport = (format: string) => {
    // Mock export functionality
    console.log(`Exporting report as ${format}...`)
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">Reports & Analytics</h1>
                <p className="text-industrial-600">Generate comprehensive attendance and absence reports</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => exportReport('pdf')}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export PDF</span>
                </button>
                <button
                  onClick={() => exportReport('excel')}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Excel</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Report Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card mb-6"
          >
            <h3 className="text-lg font-semibold text-industrial-900 mb-4">Report Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-industrial-700 mb-1">Report Type</label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="input-field"
                >
                  <option value="overview">Overview Report</option>
                  <option value="detailed">Detailed Analysis</option>
                  <option value="student">Student Report</option>
                  <option value="course">Course Report</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-industrial-700 mb-1">Time Period</label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="input-field"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="semester">This Semester</option>
                  <option value="year">This Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-industrial-700 mb-1">Department</label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Departments</option>
                  <option value="cs">Computer Science</option>
                  <option value="me">Mechanical Engineering</option>
                  <option value="ee">Electrical Engineering</option>
                  <option value="ce">Civil Engineering</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={generateReport}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Generate Report</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-blue-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-blue-600">1,247</p>
                  <p className="text-sm text-blue-600">Total Students</p>
                </div>
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-green-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-green-600">92.4%</p>
                  <p className="text-sm text-green-600">Attendance Rate</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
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
                  <p className="text-2xl font-bold text-red-600">577</p>
                  <p className="text-sm text-red-600">Total Absences</p>
                </div>
                <Calendar className="w-8 h-8 text-red-600" />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card bg-yellow-50 border-0"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-yellow-600">23</p>
                  <p className="text-sm text-yellow-600">At Risk Students</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              </div>
            </motion.div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <DashboardChart
              title="Absences by Department"
              data={departmentAbsenceData}
              type="bar"
              color="#0ea5e9"
            />
            <DashboardChart
              title="Monthly Absence Trend"
              data={monthlyTrendData}
              type="line"
              color="#10b981"
            />
          </div>

          {/* Detailed Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Absent Students */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-industrial-900">Students with High Absences</h3>
                <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {topAbsentStudents.map((student, index) => (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 bg-industrial-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-red-600 text-sm font-medium">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-industrial-900">{student.name}</p>
                        <p className="text-sm text-industrial-600">{student.id} • {student.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-red-600">{student.absences}</p>
                      <p className="text-xs text-industrial-500">{student.excused} excused</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Department Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-industrial-900">Department Performance</h3>
                <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Detailed View
                </button>
              </div>
              <div className="space-y-4">
                {departmentAbsenceData.map((dept, index) => (
                  <motion.div
                    key={dept.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-3 border border-industrial-200 rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-industrial-900">{dept.name}</h4>
                      <span className="text-sm text-industrial-500">{dept.value} total</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-industrial-600">{dept.excused} excused</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span className="text-industrial-600">{dept.unexcused} unexcused</span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-industrial-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${(dept.excused / dept.value) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Report Generation Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card mt-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-industrial-900">Report Generation</h3>
                <p className="text-sm text-industrial-600">
                  Last updated: {format(new Date(), 'MMMM d, yyyy h:mm a')}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="btn-secondary">Schedule Report</button>
                <button className="btn-primary">Generate Now</button>
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </AuthGuard>
  )
}
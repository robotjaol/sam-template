'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, Save, Bell, Shield, Database, Mail, Users, Calendar } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'

interface SettingsSection {
  id: string
  title: string
  icon: any
  description: string
}

const settingsSections: SettingsSection[] = [
  {
    id: 'general',
    title: 'General Settings',
    icon: Settings,
    description: 'Basic system configuration and preferences'
  },
  {
    id: 'notifications',
    title: 'Notifications',
    icon: Bell,
    description: 'Configure alert thresholds and notification preferences'
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    icon: Shield,
    description: 'User access controls and data privacy settings'
  },
  {
    id: 'database',
    title: 'Database',
    icon: Database,
    description: 'Database connection and backup settings'
  },
  {
    id: 'email',
    title: 'Email Configuration',
    icon: Mail,
    description: 'SMTP settings and email templates'
  },
  {
    id: 'attendance',
    title: 'Attendance Rules',
    icon: Calendar,
    description: 'Absence limits and attendance policies'
  }
]

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general')
  const [settings, setSettings] = useState({
    // General Settings
    institutionName: 'Industrial College',
    academicYear: '2024-2025',
    defaultSemester: 'Fall',
    timezone: 'America/New_York',
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    absenceThreshold: 10,
    consecutiveAbsenceAlert: 3,
    lowAttendanceThreshold: 75,
    
    // Security Settings
    sessionTimeout: 30,
    passwordMinLength: 8,
    requireTwoFactor: false,
    allowStudentSelfRegistration: true,
    
    // Attendance Rules
    maxAbsencesPerSemester: 15,
    excusedAbsenceLimit: 20,
    lateArrivalGracePeriod: 10,
    attendanceCalculationMethod: 'percentage',
    
    // Email Settings
    smtpHost: '',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    fromEmail: 'noreply@college.edu',
    
    // Database Settings
    backupFrequency: 'daily',
    retentionPeriod: 365,
    autoBackup: true
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const saveSettings = () => {
    // Mock save functionality
    console.log('Saving settings...', settings)
    // Show success message
  }

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Institution Name
          </label>
          <input
            type="text"
            value={settings.institutionName}
            onChange={(e) => handleSettingChange('institutionName', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Academic Year
          </label>
          <input
            type="text"
            value={settings.academicYear}
            onChange={(e) => handleSettingChange('academicYear', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Default Semester
          </label>
          <select
            value={settings.defaultSemester}
            onChange={(e) => handleSettingChange('defaultSemester', e.target.value)}
            className="input-field"
          >
            <option value="Fall">Fall</option>
            <option value="Spring">Spring</option>
            <option value="Summer">Summer</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Timezone
          </label>
          <select
            value={settings.timezone}
            onChange={(e) => handleSettingChange('timezone', e.target.value)}
            className="input-field"
          >
            <option value="America/New_York">Eastern Time</option>
            <option value="America/Chicago">Central Time</option>
            <option value="America/Denver">Mountain Time</option>
            <option value="America/Los_Angeles">Pacific Time</option>
          </select>
        </div>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-industrial-900">Email Notifications</h4>
            <p className="text-sm text-industrial-600">Send email alerts for attendance issues</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-industrial-900">SMS Notifications</h4>
            <p className="text-sm text-industrial-600">Send SMS alerts for critical issues</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Absence Threshold
          </label>
          <input
            type="number"
            value={settings.absenceThreshold}
            onChange={(e) => handleSettingChange('absenceThreshold', parseInt(e.target.value))}
            className="input-field"
          />
          <p className="text-xs text-industrial-500 mt-1">Alert when student exceeds this number</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Consecutive Absence Alert
          </label>
          <input
            type="number"
            value={settings.consecutiveAbsenceAlert}
            onChange={(e) => handleSettingChange('consecutiveAbsenceAlert', parseInt(e.target.value))}
            className="input-field"
          />
          <p className="text-xs text-industrial-500 mt-1">Alert after this many consecutive absences</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Low Attendance Threshold (%)
          </label>
          <input
            type="number"
            value={settings.lowAttendanceThreshold}
            onChange={(e) => handleSettingChange('lowAttendanceThreshold', parseInt(e.target.value))}
            className="input-field"
          />
          <p className="text-xs text-industrial-500 mt-1">Alert when attendance falls below this percentage</p>
        </div>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Session Timeout (minutes)
          </label>
          <input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Minimum Password Length
          </label>
          <input
            type="number"
            value={settings.passwordMinLength}
            onChange={(e) => handleSettingChange('passwordMinLength', parseInt(e.target.value))}
            className="input-field"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-industrial-900">Require Two-Factor Authentication</h4>
            <p className="text-sm text-industrial-600">Require 2FA for all admin users</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.requireTwoFactor}
              onChange={(e) => handleSettingChange('requireTwoFactor', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-industrial-900">Allow Student Self-Registration</h4>
            <p className="text-sm text-industrial-600">Let students create their own accounts</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.allowStudentSelfRegistration}
              onChange={(e) => handleSettingChange('allowStudentSelfRegistration', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>
    </div>
  )

  const renderAttendanceSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Max Absences Per Semester
          </label>
          <input
            type="number"
            value={settings.maxAbsencesPerSemester}
            onChange={(e) => handleSettingChange('maxAbsencesPerSemester', parseInt(e.target.value))}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Excused Absence Limit
          </label>
          <input
            type="number"
            value={settings.excusedAbsenceLimit}
            onChange={(e) => handleSettingChange('excusedAbsenceLimit', parseInt(e.target.value))}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Late Arrival Grace Period (minutes)
          </label>
          <input
            type="number"
            value={settings.lateArrivalGracePeriod}
            onChange={(e) => handleSettingChange('lateArrivalGracePeriod', parseInt(e.target.value))}
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-industrial-700 mb-2">
            Attendance Calculation Method
          </label>
          <select
            value={settings.attendanceCalculationMethod}
            onChange={(e) => handleSettingChange('attendanceCalculationMethod', e.target.value)}
            className="input-field"
          >
            <option value="percentage">Percentage Based</option>
            <option value="count">Count Based</option>
            <option value="weighted">Weighted Average</option>
          </select>
        </div>
      </div>
    </div>
  )

  const renderCurrentSection = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'security':
        return renderSecuritySettings()
      case 'attendance':
        return renderAttendanceSettings()
      default:
        return <div className="text-center py-8 text-industrial-500">Section under development</div>
    }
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">System Settings</h1>
                <p className="text-industrial-600">Configure system preferences and policies</p>
              </div>
              <button
                onClick={saveSettings}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="card">
                <h3 className="text-lg font-semibold text-industrial-900 mb-4">Settings</h3>
                <nav className="space-y-2">
                  {settingsSections.map((section, index) => {
                    const Icon = section.icon
                    return (
                      <motion.button
                        key={section.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                          activeSection === section.id
                            ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                            : 'text-industrial-600 hover:bg-industrial-50 hover:text-industrial-900'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${activeSection === section.id ? 'text-primary-600' : 'text-industrial-400'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{section.title}</p>
                        </div>
                      </motion.button>
                    )
                  })}
                </nav>
              </div>
            </motion.div>

            {/* Settings Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3"
            >
              <div className="card">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-industrial-900 mb-2">
                    {settingsSections.find(s => s.id === activeSection)?.title}
                  </h2>
                  <p className="text-industrial-600">
                    {settingsSections.find(s => s.id === activeSection)?.description}
                  </p>
                </div>

                {renderCurrentSection()}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
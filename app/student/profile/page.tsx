'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, MapPin, Calendar, Edit, Save, Camera, Shield } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import AuthGuard from '@/components/AuthGuard'
import { useAuth } from '@/contexts/AuthContext'

export default function StudentProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [profile, setProfile] = useState({
    firstName: user?.profile?.first_name || 'John',
    lastName: user?.profile?.last_name || 'Doe',
    email: user?.email || 'john.doe@college.edu',
    phone: '+1 (555) 123-4567',
    address: '123 College Street, University City, UC 12345',
    studentId: '2024001',
    department: 'Computer Science',
    yearLevel: 3,
    section: 'A',
    enrollmentDate: '2022-08-15',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Mother',
      phone: '+1 (555) 987-6543'
    }
  })

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleProfileUpdate = () => {
    // Mock profile update
    console.log('Updating profile...', profile)
    setIsEditing(false)
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match')
      return
    }
    
    // Mock password change
    console.log('Changing password...')
    setShowPasswordModal(false)
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleInputChange = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleEmergencyContactChange = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      emergencyContact: {
        ...prev.emergencyContact,
        [field]: value
      }
    }))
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
                <h1 className="text-3xl font-bold text-industrial-900 mb-2">My Profile</h1>
                <p className="text-industrial-600">Manage your personal information and account settings</p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>Change Password</span>
                </button>
                {isEditing ? (
                  <button
                    onClick={handleProfileUpdate}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Picture and Basic Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="card text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-4xl font-bold text-primary-600">
                      {profile.firstName[0]}{profile.lastName[0]}
                    </span>
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700 transition-colors duration-200">
                      <Camera className="w-5 h-5" />
                    </button>
                  )}
                </div>
                
                <h2 className="text-xl font-semibold text-industrial-900 mb-1">
                  {profile.firstName} {profile.lastName}
                </h2>
                <p className="text-industrial-600 mb-2">{profile.studentId}</p>
                <p className="text-sm text-industrial-500 mb-4">{profile.department}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-center space-x-2 text-industrial-600">
                    <Calendar className="w-4 h-4" />
                    <span>Year {profile.yearLevel}, Section {profile.section}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-industrial-600">
                    <Calendar className="w-4 h-4" />
                    <span>Enrolled: {new Date(profile.enrollmentDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Profile Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Personal Information */}
              <div className="card">
                <h3 className="text-lg font-semibold text-industrial-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      First Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profile.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-industrial-900 py-2">{profile.firstName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Last Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profile.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-industrial-900 py-2">{profile.lastName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Email Address
                    </label>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-industrial-400" />
                      <p className="text-industrial-900">{profile.email}</p>
                    </div>
                    <p className="text-xs text-industrial-500 mt-1">Email cannot be changed</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-industrial-400" />
                        <p className="text-industrial-900">{profile.phone}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Address
                    </label>
                    {isEditing ? (
                      <textarea
                        value={profile.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="input-field"
                        rows={2}
                      />
                    ) : (
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-industrial-400 mt-1" />
                        <p className="text-industrial-900">{profile.address}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div className="card">
                <h3 className="text-lg font-semibold text-industrial-900 mb-4">Academic Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Student ID
                    </label>
                    <p className="text-industrial-900 py-2">{profile.studentId}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Department
                    </label>
                    <p className="text-industrial-900 py-2">{profile.department}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Year Level
                    </label>
                    <p className="text-industrial-900 py-2">Year {profile.yearLevel}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Section
                    </label>
                    <p className="text-industrial-900 py-2">Section {profile.section}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Enrollment Date
                    </label>
                    <p className="text-industrial-900 py-2">
                      {new Date(profile.enrollmentDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="card">
                <h3 className="text-lg font-semibold text-industrial-900 mb-4">Emergency Contact</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Contact Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profile.emergencyContact.name}
                        onChange={(e) => handleEmergencyContactChange('name', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-industrial-900 py-2">{profile.emergencyContact.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Relationship
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profile.emergencyContact.relationship}
                        onChange={(e) => handleEmergencyContactChange('relationship', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-industrial-900 py-2">{profile.emergencyContact.relationship}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Phone Number
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={profile.emergencyContact.phone}
                        onChange={(e) => handleEmergencyContactChange('phone', e.target.value)}
                        className="input-field"
                      />
                    ) : (
                      <p className="text-industrial-900 py-2">{profile.emergencyContact.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {isEditing && (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProfileUpdate}
                    className="btn-primary"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </motion.div>
          </div>

          {/* Change Password Modal */}
          {showPasswordModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowPasswordModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white rounded-xl shadow-xl max-w-md w-full p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-industrial-900">Change Password</h3>
                  <button
                    onClick={() => setShowPasswordModal(false)}
                    className="text-industrial-400 hover:text-industrial-600"
                  >
                    ×
                  </button>
                </div>
                
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-industrial-700 mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div className="flex items-center space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowPasswordModal(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary flex-1"
                    >
                      Change Password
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
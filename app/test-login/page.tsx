'use client'

import { useAuth } from '@/contexts/AuthContext'
import { signIn, signOut } from '@/lib/auth'
import { useState } from 'react'

export default function TestLoginPage() {
  const { user, loading, isAdmin, isStudent, refreshUser } = useAuth()
  const [email, setEmail] = useState('admin@test.com')
  const [password, setPassword] = useState('admin123')

  const handleLogin = async () => {
    try {
      await signIn(email, password)
      await refreshUser()
      console.log('Login completed')
    } catch (error) {
      console.error('Login error:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await signOut()
      await refreshUser()
      console.log('Logout completed')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">Test Login Page</h1>
        
        <div className="mb-4">
          <p><strong>Loading:</strong> {loading ? 'Yes' : 'No'}</p>
          <p><strong>User:</strong> {user ? user.email : 'None'}</p>
          <p><strong>Role:</strong> {user ? user.role : 'None'}</p>
          <p><strong>Is Admin:</strong> {isAdmin ? 'Yes' : 'No'}</p>
          <p><strong>Is Student:</strong> {isStudent ? 'Yes' : 'No'}</p>
        </div>

        {!user ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              Login
            </button>
            
            <div className="space-y-2">
              <button
                onClick={() => {
                  setEmail('admin@test.com')
                  setPassword('admin123')
                }}
                className="w-full bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
              >
                Use Admin Account
              </button>
              <button
                onClick={() => {
                  setEmail('student@test.com')
                  setPassword('student123')
                }}
                className="w-full bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
              >
                Use Student Account
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-green-600">✅ Logged in as {user.email}</p>
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
            
            <div className="space-y-2">
              <a
                href={isAdmin ? '/' : '/student'}
                className="block w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 text-center"
              >
                Go to Dashboard
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
'use client'

import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings, 
  BookOpen,
  UserCheck,
  AlertTriangle,
  LogOut
} from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { signOut } from '@/lib/auth'

const adminNavigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Students', href: '/students', icon: Users },
  { name: 'Attendance', href: '/attendance', icon: UserCheck },
  { name: 'Absences', href: '/absences', icon: Calendar },
  { name: 'Courses', href: '/courses', icon: BookOpen },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Alerts', href: '/alerts', icon: AlertTriangle },
  { name: 'Settings', href: '/settings', icon: Settings },
]

const studentNavigation = [
  { name: 'My Dashboard', href: '/student', icon: LayoutDashboard },
  { name: 'My Absences', href: '/student/absences', icon: Calendar },
  { name: 'My Courses', href: '/student/courses', icon: BookOpen },
  { name: 'Profile', href: '/student/profile', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isAdmin, isStudent } = useAuth()

  const navigation = isAdmin ? adminNavigation : studentNavigation

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/login')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-industrial-200"
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-industrial-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-industrial-900">AbsenceTracker</h1>
              <p className="text-xs text-industrial-500">
                {isAdmin ? 'Admin Panel' : 'Student Portal'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item, index) => {
            const isActive = pathname === item.href
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                      : 'text-industrial-600 hover:bg-industrial-50 hover:text-industrial-900'
                  }`}
                >
                  <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary-600' : 'text-industrial-400'}`} />
                  {item.name}
                </Link>
              </motion.div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-industrial-200">

          
          <div className="flex items-center space-x-3 px-3 py-2 mb-3">
            <div className="w-8 h-8 bg-industrial-200 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-industrial-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-industrial-900 truncate">
                {user?.profile?.first_name} {user?.profile?.last_name}
              </p>
              <p className="text-xs text-industrial-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
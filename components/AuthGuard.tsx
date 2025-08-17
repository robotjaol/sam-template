'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import LoadingSpinner from './LoadingSpinner'

interface AuthGuardProps {
  children: React.ReactNode
  requireAdmin?: boolean
}

export default function AuthGuard({ children, requireAdmin = false }: AuthGuardProps) {
  const { user, loading, isAdmin } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [redirecting, setRedirecting] = useState(false)

  useEffect(() => {
    if (!loading && !redirecting) {
      const publicRoutes = ['/login', '/register']
      const isPublicRoute = publicRoutes.includes(pathname)

      // If no user and trying to access protected route
      if (!user && !isPublicRoute) {
        setRedirecting(true)
        router.push('/login')
        return
      }

      // If user exists but wrong role for this route
      if (user && !isPublicRoute) {
        if (requireAdmin && !isAdmin) {
          setRedirecting(true)
          router.push('/student')
          return
        }
        
        // Admin trying to access student routes
        if (pathname.startsWith('/student') && isAdmin) {
          setRedirecting(true)
          router.push('/')
          return
        }
        
        // Student trying to access admin routes
        const adminRoutes = ['/', '/students', '/attendance', '/absences', '/courses', '/reports', '/alerts', '/settings']
        if (adminRoutes.includes(pathname) && !isAdmin) {
          setRedirecting(true)
          router.push('/student')
          return
        }
      }
    }
  }, [user, loading, isAdmin, requireAdmin, router, pathname, redirecting])

  // Reset redirecting state when pathname changes
  useEffect(() => {
    setRedirecting(false)
  }, [pathname])

  if (loading || redirecting) {
    return <LoadingSpinner />
  }

  // Show login page content if on public route
  const publicRoutes = ['/login', '/register']
  if (publicRoutes.includes(pathname)) {
    return <>{children}</>
  }

  // Require authentication for protected routes
  if (!user) {
    return null
  }

  // Require admin role if specified
  if (requireAdmin && !isAdmin) {
    return null
  }

  return <>{children}</>
}
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useNavigationHistory } from '@/hooks/useNavigationHistory'

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: string
  redirectTo?: string
}

export default function AuthGuard({ 
  children, 
  requiredRole, 
  redirectTo = '/auth' 
}: AuthGuardProps) {
  const { isAuthenticated, user, isLoading } = useAuth()
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const { getDashboardType } = useNavigationHistory()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(redirectTo)
        return
      }

      if (requiredRole && user?.role !== requiredRole) {
        // Get the current path to determine which dashboard to redirect to
        const currentPath = window.location.pathname
        const currentDashboardType = getDashboardType(currentPath)
        
        // Redirect to appropriate dashboard based on user role, but respect current dashboard type
        if (user?.role === 'admin') {
          // If user is admin but on vendor/supplier dashboard, redirect to admin dashboard
          if (currentDashboardType === 'vendor' || currentDashboardType === 'supplier') {
            router.push('/dashboard')
          } else {
            router.push('/dashboard')
          }
        } else if (user?.role === 'vendor') {
          // If user is vendor but on admin/supplier dashboard, redirect to vendor dashboard
          if (currentDashboardType === 'admin' || currentDashboardType === 'supplier') {
            router.push('/dashboard/vendor')
          } else {
            router.push('/dashboard/vendor')
          }
        } else if (user?.role === 'supplier') {
          // If user is supplier but on admin/vendor dashboard, redirect to supplier dashboard
          if (currentDashboardType === 'admin' || currentDashboardType === 'vendor') {
            router.push('/dashboard/supplier')
          } else {
            router.push('/dashboard/supplier')
          }
        } else {
          router.push('/dashboard')
        }
        return
      }

      setIsAuthorized(true)
    }
  }, [isAuthenticated, user, requiredRole, isLoading, router, redirectTo, getDashboardType])

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-vendor-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vendor-primary mx-auto"></div>
          <p className="mt-4 text-vendor-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  // Show unauthorized message
  if (!isAuthenticated) {
    return null // Will redirect
  }

  // Show children if authorized
  if (isAuthorized) {
    return <>{children}</>
  }

  // Still checking authorization
  return (
    <div className="min-h-screen bg-vendor-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vendor-primary mx-auto"></div>
        <p className="mt-4 text-vendor-text-secondary">Checking permissions...</p>
      </div>
    </div>
  )
}

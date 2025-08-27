'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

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

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push(redirectTo)
        return
      }

      if (requiredRole && user?.role !== requiredRole) {
        // Redirect to appropriate dashboard based on user role
        if (user?.role === 'admin') {
          router.push('/dashboard')
        } else if (user?.role === 'vendor') {
          router.push('/dashboard/vendor')
        } else if (user?.role === 'supplier') {
          router.push('/dashboard/supplier')
        } else {
          router.push('/dashboard')
        }
        return
      }

      setIsAuthorized(true)
    }
  }, [isAuthenticated, user, requiredRole, isLoading, router, redirectTo])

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

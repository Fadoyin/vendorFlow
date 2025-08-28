'use client'

import { useNavigationHistory } from '@/hooks/useNavigationHistory'
import { useEffect } from 'react'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { getDashboardType } = useNavigationHistory()

  // This effect ensures that the navigation history hook is properly initialized
  // for all dashboard pages and prevents cross-dashboard navigation
  useEffect(() => {
    // The navigation history hook will handle all the logic
    // This is just to ensure the hook is active in the layout
  }, [])

  return (
    <div className="dashboard-layout">
      {children}
    </div>
  )
}

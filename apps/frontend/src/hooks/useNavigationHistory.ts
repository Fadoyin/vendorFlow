import { useEffect, useRef } from 'react'
import { useRouter, usePathname } from 'next/navigation'

interface NavigationState {
  path: string
  timestamp: number
}

export function useNavigationHistory() {
  const router = useRouter()
  const pathname = usePathname()
  const navigationHistory = useRef<NavigationState[]>([])
  const isNavigating = useRef(false)

  // Get the dashboard type from the current path
  const getDashboardType = (path: string): 'admin' | 'vendor' | 'supplier' | null => {
    if (path.startsWith('/dashboard/vendor')) return 'vendor'
    if (path.startsWith('/dashboard/supplier')) return 'supplier'
    if (path.startsWith('/dashboard') && !path.startsWith('/dashboard/vendor') && !path.startsWith('/dashboard/supplier')) return 'admin'
    return null
  }

  // Check if two paths belong to the same dashboard type
  const isSameDashboardType = (path1: string, path2: string): boolean => {
    const type1 = getDashboardType(path1)
    const type2 = getDashboardType(path2)
    return type1 === type2 && type1 !== null
  }

  // Get the previous path within the same dashboard type
  const getPreviousPathInSameDashboard = (currentPath: string): string | null => {
    const currentType = getDashboardType(currentPath)
    if (!currentType) return null

    // Find the most recent path of the same dashboard type
    for (let i = navigationHistory.current.length - 2; i >= 0; i--) {
      const historyPath = navigationHistory.current[i].path
      if (isSameDashboardType(historyPath, currentPath)) {
        return historyPath
      }
    }

    // If no previous path in same dashboard, return the main dashboard for that type
    if (currentType === 'vendor') return '/dashboard/vendor'
    if (currentType === 'supplier') return '/dashboard/supplier'
    if (currentType === 'admin') return '/dashboard'
    
    return null
  }

  // Custom back navigation that respects dashboard boundaries
  const goBack = () => {
    const previousPath = getPreviousPathInSameDashboard(pathname)
    
    if (previousPath && previousPath !== pathname) {
      isNavigating.current = true
      router.push(previousPath)
    } else {
      // If no previous path in same dashboard, go to the main dashboard for current type
      const currentType = getDashboardType(pathname)
      if (currentType === 'vendor') {
        router.push('/dashboard/vendor')
      } else if (currentType === 'supplier') {
        router.push('/dashboard/supplier')
      } else if (currentType === 'admin') {
        router.push('/dashboard')
      }
    }
  }

  // Add current path to navigation history
  useEffect(() => {
    if (!isNavigating.current) {
      const currentState: NavigationState = {
        path: pathname,
        timestamp: Date.now()
      }

      // Remove duplicate consecutive entries
      if (navigationHistory.current.length === 0 || 
          navigationHistory.current[navigationHistory.current.length - 1].path !== pathname) {
        navigationHistory.current.push(currentState)
      }

      // Keep only last 50 entries to prevent memory issues
      if (navigationHistory.current.length > 50) {
        navigationHistory.current = navigationHistory.current.slice(-50)
      }
    } else {
      isNavigating.current = false
    }
  }, [pathname])

  // Override browser back button behavior
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      event.preventDefault()
      
      // Check if the previous page in browser history is from a different dashboard
      const previousPath = getPreviousPathInSameDashboard(pathname)
      
      if (previousPath && previousPath !== pathname) {
        // Navigate to the previous path within the same dashboard
        isNavigating.current = true
        router.push(previousPath)
      } else {
        // If no previous path in same dashboard, prevent navigation and stay in current dashboard
        const currentType = getDashboardType(pathname)
        if (currentType === 'vendor') {
          router.push('/dashboard/vendor')
        } else if (currentType === 'supplier') {
          router.push('/dashboard/supplier')
        } else if (currentType === 'admin') {
          router.push('/dashboard')
        }
      }
    }

    window.addEventListener('popstate', handlePopState)
    
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [pathname, router])

  return {
    goBack,
    getPreviousPathInSameDashboard,
    isSameDashboardType,
    getDashboardType
  }
}

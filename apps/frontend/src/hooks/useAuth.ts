import { useEffect } from 'react'
import { useAuthStore } from '@/store'
import authService from '@/services/auth.service'
import { User } from '@/types'

export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    login: storeLogin,
    logout: storeLogout,
    setLoading,
  } = useAuthStore()

  // Initialize auth state on mount
  useEffect(() => {
    authService.initializeAuth()
  }, [])

  const login = async (email: string, password: string) => {
    return await authService.login(email, password)
  }

  const register = async (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    companyName: string
    role?: string
    phone?: string
    address?: string
    city?: string
    state?: string
    zipCode?: string
    country?: string
  }) => {
    return await authService.register(userData)
  }

  const logout = async () => {
    await authService.logout()
  }

  const refreshToken = async () => {
    return await authService.refreshToken()
  }

  const forgotPassword = async (email: string) => {
    return await authService.forgotPassword(email)
  }

  const resetPassword = async (resetToken: string, newPassword: string) => {
    return await authService.resetPassword(resetToken, newPassword)
  }

  const getProfile = async () => {
    return await authService.getProfile()
  }

  const updateProfile = async (updateData: Partial<User>) => {
    return await authService.updateProfile(updateData)
  }

  const changePassword = async (currentPassword: string, newPassword: string) => {
    return await authService.changePassword(currentPassword, newPassword)
  }

  const isAdmin = () => user?.role === 'admin'
  const isVendor = () => user?.role === 'vendor'
  const isSupplier = () => user?.role === 'supplier'

  const hasPermission = (permission: string) => {
    if (!user?.permissions) return false
    return user.permissions.includes(permission as any)
  }

  return {
    // State
    user,
    token,
    isAuthenticated,
    isLoading,
    
    // Methods
    login,
    register,
    logout,
    refreshToken,
    forgotPassword,
    resetPassword,
    getProfile,
    updateProfile,
    changePassword,
    
    // Role checks
    isAdmin,
    isVendor,
    isSupplier,
    hasPermission,
    
    // Utility
    setLoading,
  }
}

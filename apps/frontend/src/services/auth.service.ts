import apiService from './api'
import { useAuthStore } from '@/store'
import { User, UserRole } from '@/types'

class AuthService {
  private store = useAuthStore.getState()

  async login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      this.store.setLoading(true)
      
      const response = await apiService.login(email, password)
      
      // Store token in localStorage
      localStorage.setItem('auth-token', response.access_token)
      
      // Convert ApiUser to User and update store
      const user: User = {
        _id: response.user.id,
        firstName: response.user.firstName,
        lastName: response.user.lastName,
        email: response.user.email,
        role: response.user.role as UserRole,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      this.store.login(user, response.access_token)
      
      return { success: true, message: 'Login successful', user }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed'
      return { success: false, message }
    } finally {
      this.store.setLoading(false)
    }
  }

  async register(userData: {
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
  }): Promise<{ success: boolean; message: string }> {
    try {
      this.store.setLoading(true)
      
      const response = await apiService.register(userData)
      
      // Store token in localStorage
      localStorage.setItem('auth-token', response.access_token)
      
      // Convert ApiUser to User and update store
      const user: User = {
        _id: response.user.id,
        firstName: response.user.firstName,
        lastName: response.user.lastName,
        email: response.user.email,
        role: response.user.role as UserRole,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      this.store.login(user, response.access_token)
      
      return { success: true, message: 'Registration successful' }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed'
      return { success: false, message }
    } finally {
      this.store.setLoading(false)
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear token from localStorage
      localStorage.removeItem('auth-token')
      
      // Update store
      this.store.logout()
    } catch (error) {
      console.error('Logout error:', error)
      // Force logout even if there's an error
      localStorage.removeItem('auth-token')
      this.store.logout()
    }
  }

  async refreshToken(): Promise<boolean> {
    try {
      const response = await apiService.refreshToken()
      
      // Update token in localStorage
      localStorage.setItem('auth-token', response.access_token)
      
      return true
    } catch (error) {
      console.error('Token refresh failed:', error)
      // If refresh fails, logout the user
      this.logout()
      return false
    }
  }

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiService.forgotPassword(email)
      return { success: true, message: 'Password reset email sent successfully' }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Password reset request failed'
      return { success: false, message }
    }
  }

  async resetPassword(resetToken: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiService.resetPassword(resetToken, newPassword)
      return { success: true, message: 'Password reset successfully' }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Password reset failed'
      return { success: false, message }
    }
  }

  async getProfile(): Promise<User | null> {
    try {
      const user = await apiService.getProfile()
      return user
    } catch (error) {
      console.error('Failed to get profile:', error)
      return null
    }
  }

  async updateProfile(updateData: Partial<User>): Promise<{ success: boolean; message: string; user?: User }> {
    try {
      const user = await apiService.updateProfile(updateData)
      return { success: true, message: 'Profile updated successfully', user }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Profile update failed'
      return { success: false, message }
    }
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const response = await apiService.changePassword(currentPassword, newPassword)
      return { success: true, message: 'Password changed successfully' }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Password change failed'
      return { success: false, message }
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem('auth-token')
    return !!token && this.store.isAuthenticated
  }

  // Get current user
  getCurrentUser(): User | null {
    return this.store.user
  }

  // Get auth token
  getToken(): string | null {
    return localStorage.getItem('auth-token')
  }

  // Initialize auth state from localStorage
  initializeAuth(): void {
    const token = localStorage.getItem('auth-token')
    if (token) {
      // Try to get user profile to restore session
      this.getProfile().then(user => {
        if (user) {
          this.store.login(user, token)
        } else {
          // If profile fetch fails, clear invalid token
          this.logout()
        }
      })
    }
  }
}

export const authService = new AuthService()
export default authService

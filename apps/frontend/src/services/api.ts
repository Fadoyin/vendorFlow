import { ApiResponse, ApiError } from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

class ApiService {
  private baseUrl: string

  constructor() {
    this.baseUrl = API_BASE_URL
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // Add auth token if available
    const token = localStorage.getItem('auth-token')
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      }
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorData: ApiError = await response.json().catch(() => ({
          message: 'An error occurred',
          statusCode: response.status,
          error: 'Unknown error',
        }))
        
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('An unexpected error occurred')
    }
  }

  // Authentication endpoints
  async login(email: string, password: string) {
    return this.request<{
      access_token: string
      user: {
        id: string
        email: string
        firstName: string
        lastName: string
        role: string
        companyName: string
        status: string
      }
    }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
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
  }) {
    return this.request<{
      access_token: string
      user: {
        id: string
        email: string
        firstName: string
        lastName: string
        role: string
        companyName: string
        status: string
      }
      message: string
    }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async refreshToken() {
    return this.request<{ access_token: string }>('/api/auth/refresh', {
      method: 'POST',
    })
  }

  async forgotPassword(email: string) {
    return this.request<{ message: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  }

  async resetPassword(resetToken: string, newPassword: string) {
    return this.request<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ resetToken, newPassword }),
    })
  }

  async getProfile() {
    return this.request<any>('/api/auth/profile', {
      method: 'GET',
    })
  }

  async updateProfile(updateData: any) {
    return this.request<any>('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(updateData),
    })
  }

  async changePassword(currentPassword: string, newPassword: string) {
    return this.request<{ message: string }>('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    })
  }

  // Forecasting methods
  async getForecastStats() {
    return this.request<any>('/api/forecasts/stats', {
      method: 'GET',
    })
  }

  async getForecasts() {
    return this.request<any[]>('/api/forecasts', {
      method: 'GET',
    })
  }

  async generateCostForecast(data: any) {
    return this.request<any>('/api/forecasts/cost', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async generateInventoryForecast(data: any) {
    return this.request<any>('/api/forecasts/inventory', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Generic API methods
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' })
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }

  async patch<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }
}

export const apiService = new ApiService()
export default apiService

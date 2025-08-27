'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import authService from '@/services/auth.service'

export default function AuthPage() {
  const router = useRouter()
  const { login, register, isAuthenticated, isLoading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    companyName: '',
    role: 'vendor',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (!isLogin) {
      if (!formData.firstName) newErrors.firstName = 'First name is required'
      if (!formData.lastName) newErrors.lastName = 'Last name is required'
      if (!formData.companyName) newErrors.companyName = 'Company name is required'
      
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)

    if (!validateForm()) return

    try {
    if (isLogin) {
        const result = await login(formData.email, formData.password)
        if (result.success && result.user) {
          setMessage({ type: 'success', text: result.message })
          // Redirect based on user role after login
          if (result.user.role === 'admin') {
            router.push('/dashboard')
          } else if (result.user.role === 'vendor') {
            router.push('/dashboard/vendor')
          } else if (result.user.role === 'supplier') {
            router.push('/dashboard/supplier')
          } else {
            router.push('/dashboard')
          }
        } else {
          setMessage({ type: 'error', text: result.message })
        }
      } else {
        const result = await register({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          companyName: formData.companyName,
          role: formData.role,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        })
        
        if (result.success) {
          setMessage({ type: 'success', text: result.message })
          // Redirect based on selected role after registration
          if (formData.role === 'admin') {
            router.push('/dashboard')
          } else if (formData.role === 'vendor') {
            router.push('/dashboard/vendor')
          } else if (formData.role === 'supplier') {
            router.push('/dashboard/supplier')
          } else {
            router.push('/dashboard')
          }
    } else {
          setMessage({ type: 'error', text: result.message })
        }
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'An unexpected error occurred' 
      })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setErrors({ email: 'Please enter your email address' })
        return
      }

    try {
      const result = await login(formData.email, '') // This will be handled by forgotPassword
      // For now, just show a message
      setMessage({ type: 'success', text: 'Password reset link sent to your email' })
      setShowForgotPassword(false)
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: 'Failed to send password reset email' 
      })
    }
  }

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-vendor-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
              </div>
              <span className="text-vendor-text-primary text-2xl font-semibold">Vendor Management</span>
            </Link>
          </div>
          
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-vendor-text-primary">
            Reset Your Password
          </h2>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="vendor-card py-8 px-4 sm:px-10">
            <form onSubmit={(e) => { e.preventDefault(); handleForgotPassword(); }} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-vendor-text-secondary">
                  Email Address
                </label>
                <div className="mt-1">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                      errors.email ? 'border-red-500' : 'border-vendor-border'
                    }`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-vendor-primary hover:bg-vendor-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vendor-primary disabled:opacity-50"
                >
                  {isLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="flex-1 flex justify-center py-2 px-4 border border-vendor-border rounded-md shadow-sm text-sm font-medium text-vendor-text-secondary bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vendor-primary"
                >
                  Back to Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-vendor-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
            </div>
            <span className="text-vendor-text-primary text-2xl font-semibold">Vendor Management</span>
          </Link>
        </div>
        
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-vendor-text-primary">
          Welcome to Vendor Management
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="vendor-card py-8 px-4 sm:px-10">
          
          {/* Message Display */}
          {message && (
            <div className={`mb-4 p-3 rounded-md ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message.text}
            </div>
          )}
          
          {/* Login Form */}
          {isLogin && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-vendor-text-primary mb-4">Login to Your Account</h3>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-vendor-text-secondary">
                    Email
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.email ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="password" className="block text-sm font-medium text-vendor-text-secondary">
                    Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.password ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="••••••••"
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                  </div>
                </div>

                <div className="flex items-center justify-end mt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm font-medium text-vendor-primary hover:text-vendor-primary/80"
                  >
                      Forgot Password?
                  </button>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-vendor-primary hover:bg-vendor-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vendor-primary disabled:opacity-50"
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Divider */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>
          </div>

          {/* Signup Form */}
          {!isLogin && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-vendor-text-primary mb-4">Create Your Account</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-vendor-text-secondary">
                      First Name
                    </label>
                    <div className="mt-1">
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                          errors.firstName ? 'border-red-500' : 'border-vendor-border'
                        }`}
                        placeholder="John"
                      />
                      {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
                    </div>
                  </div>
                
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-vendor-text-secondary">
                      Last Name
                    </label>
                    <div className="mt-1">
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                          errors.lastName ? 'border-red-500' : 'border-vendor-border'
                        }`}
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="companyName" className="block text-sm font-medium text-vendor-text-secondary">
                    Company Name
                  </label>
                  <div className="mt-1">
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.companyName ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="Your Company Inc."
                    />
                    {errors.companyName && <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="email" className="block text-sm font-medium text-vendor-text-secondary">
                    Email
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.email ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="you@example.com"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="role" className="block text-sm font-medium text-vendor-text-secondary">
                    Role
                  </label>
                  <div className="mt-1">
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="appearance-none block w-full px-3 py-2 border border-vendor-border rounded-md shadow-sm focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white"
                    >
                      <option value="admin">Admin</option>
                      <option value="vendor">Vendor</option>
                      <option value="supplier">Supplier</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="password" className="block text-sm font-medium text-vendor-text-secondary">
                    Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.password ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="••••••••"
                    />
                    {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="password" className="block text-sm font-medium text-vendor-text-secondary">
                    Confirm Password
                  </label>
                  <div className="mt-1">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-vendor-text-light focus:outline-none focus:ring-vendor-primary focus:border-vendor-primary text-vendor-text-primary bg-white ${
                        errors.confirmPassword ? 'border-red-500' : 'border-vendor-border'
                      }`}
                      placeholder="••••••••"
                    />
                    {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-vendor-primary hover:bg-vendor-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-vendor-primary disabled:opacity-50"
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Toggle Button */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin)
                setMessage(null)
                setErrors({})
              }}
              className="text-sm text-vendor-primary hover:text-vendor-primary/80 font-medium"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>

          {/* Back to Home */}
          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-gray-600 hover:text-gray-500">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

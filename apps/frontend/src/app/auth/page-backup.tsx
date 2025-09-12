'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { authApi } from '@/lib/api'
import { OtpVerificationModal } from '@/components/auth/OtpVerificationModal'

export default function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isClient, setIsClient] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    companyName: '',
    role: 'vendor'
  })

  // Handle client-side hydration
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return
    
    const mode = searchParams.get('mode')
    if (mode === 'register') {
      setIsLogin(false)
    } else {
      setIsLogin(true)
    }
  }, [isClient, searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setIsLoading(true)

    try {
      if (isLogin) {
        // Handle login
        console.log('Login attempt:', { email: formData.email })
        const response = await authApi.login({
          email: formData.email,
          password: formData.password
        })
        
        if (response.data?.access_token) {
          // Store authentication data
          localStorage.setItem('access_token', response.data.access_token)
          localStorage.setItem('authToken', response.data.access_token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
          localStorage.setItem('tokenExpiry', (Date.now() + (response.data.expires_in * 1000)).toString())
          
          setSuccess('Login successful! Redirecting...')
          
          // Redirect to dashboard after short delay
          setTimeout(() => {
            router.push('/dashboard')
          }, 1000)
        } else if (response.error) {
          setError(response.error)
        } else {
          setError('Login failed - please check your credentials')
        }
      } else {
        // Handle signup
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match!')
          return
        }

        if (formData.password.length < 8) {
          setError('Password must be at least 8 characters long')
          return
        }

        const response = await authApi.register({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          companyName: formData.companyName,
          role: formData.role as any
        })

        if (response.data?.access_token) {
          // Store authentication data
          localStorage.setItem('access_token', response.data.access_token)
          localStorage.setItem('authToken', response.data.access_token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
          localStorage.setItem('tokenExpiry', (Date.now() + (response.data.expires_in * 1000)).toString())
          
          setSuccess('Registration successful! Redirecting...')
          
          // Redirect to dashboard after short delay
          setTimeout(() => {
            router.push('/dashboard')
          }, 1000)
        }
      }
    } catch (error: any) {
      console.error('Registration error:', error)
      
      // Handle specific error cases
      if (error.message?.includes('Email already registered') || error.message?.includes('409')) {
        setError('This email is already registered. Please use a different email or try logging in.')
      } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
        setError('Network error. Please check your connection and try again.')
      } else if (error.message?.includes('password')) {
        setError('Password does not meet requirements. Please use at least 8 characters.')
      } else {
        setError(error.message || 'Registration failed. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-revtrack-primary via-revtrack-secondary to-revtrack-primary/90 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-revtrack-primary via-revtrack-secondary to-revtrack-primary/90 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-lg">
        {/* Logo and branding */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center">
            <div className="relative">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-4 hover:scale-105 transition-transform duration-200">
                <svg className="w-8 h-8 text-revtrack-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">VendorFlow</h1>
          <p className="text-white/80 text-lg">Supply Chain Management Platform</p>
        </div>

        {/* Main form card */}
        <div className="mt-8">
          <div className="bg-white rounded-2xl shadow-2xl px-8 py-10 relative overflow-hidden">
            {/* Card decoration */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-revtrack-primary to-revtrack-secondary"></div>
            
            <div className="relative">
              {/* Toggle buttons */}
              <div className="flex rounded-xl bg-revtrack-background p-1 mb-8">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 rounded-lg py-2 px-4 text-sm font-semibold transition-all duration-200 ${
                    isLogin
                      ? 'bg-white text-revtrack-text-primary shadow-sm'
                      : 'text-revtrack-text-secondary hover:text-revtrack-text-primary'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 rounded-lg py-2 px-4 text-sm font-semibold transition-all duration-200 ${
                    !isLogin
                      ? 'bg-white text-revtrack-text-primary shadow-sm'
                      : 'text-revtrack-text-secondary hover:text-revtrack-text-primary'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-revtrack-text-primary mb-2">
                  {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-revtrack-text-secondary">
                  {isLogin 
                    ? 'Sign in to access your dashboard' 
                    : 'Join VendorFlow to manage your supply chain'
                  }
                </p>
              </div>

              {/* Error message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700 font-medium">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Success message */}
              {success && (
                <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-400 rounded-md">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-green-700 font-medium">{success}</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Login Form */}
                {isLogin && (
                  <>
                    {/* Email field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                          </svg>
                        </div>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                                                      placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    {/* Password field */}
                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          required
                          value={formData.password}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-12 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="••••••••"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-revtrack-text-light hover:text-revtrack-text-secondary focus:outline-none"
                          >
                            {showPassword ? (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                              </svg>
                            ) : (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Forgot password link */}
                    <div className="flex justify-end">
                      <a 
                        href="#" 
                        className="text-sm font-semibold text-revtrack-primary hover:text-revtrack-secondary transition-colors"
                      >
                        Forgot password?
                      </a>
                    </div>


                  </>
                )}

                {/* Signup Form */}
                {!isLogin && (
                  <>
                    {/* Name fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                          First Name
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full px-3 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="John"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                          Last Name
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full px-3 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    
                    {/* Company name */}
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Company Name
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          required
                          value={formData.companyName}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="Acme Corporation"
                        />
                      </div>
                    </div>
                    
                    {/* Email */}
                    <div>
                      <label htmlFor="signup-email" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                          </svg>
                        </div>
                        <input
                          id="signup-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="Enter your email address"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label htmlFor="signup-password" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                        <input
                          id="signup-password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={formData.password}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-12 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="••••••••"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-revtrack-text-light hover:text-revtrack-text-secondary focus:outline-none"
                          >
                            {showPassword ? (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                              </svg>
                            ) : (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-revtrack-text-light">Must be at least 8 characters</p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label htmlFor="confirm-password" className="block text-sm font-semibold text-revtrack-text-primary mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-revtrack-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <input
                          id="confirm-password"
                          name="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          autoComplete="new-password"
                          required
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="appearance-none relative block w-full pl-10 pr-12 py-3 border border-revtrack-border rounded-xl placeholder-revtrack-text-light text-revtrack-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent transition-all duration-200 hover:border-revtrack-primary/50"
                          placeholder="••••••••"
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="text-revtrack-text-light hover:text-revtrack-text-secondary focus:outline-none"
                          >
                            {showConfirmPassword ? (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                              </svg>
                            ) : (
                              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Role selection */}
                    <div>
                      <label className="block text-sm font-semibold text-revtrack-text-primary mb-3">
                        Select Your Role
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { value: 'admin', label: 'Admin', icon: '👑', description: 'Full system access' },
                          { value: 'vendor', label: 'Vendor', icon: '🏪', description: 'Sell products' },
                          { value: 'supplier', label: 'Supplier', icon: '🚚', description: 'Supply inventory' }
                        ].map((role) => (
                          <label 
                            key={role.value}
                            className={`relative flex flex-col items-center p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-revtrack-primary/50 ${
                              formData.role === role.value 
                                ? 'border-revtrack-primary bg-revtrack-primary/5' 
                                : 'border-revtrack-border bg-white'
                            }`}
                          >
                            <input
                              type="radio"
                              name="role"
                              value={role.value}
                              checked={formData.role === role.value}
                              onChange={handleInputChange}
                              className="sr-only"
                            />
                            <div className="text-2xl mb-1">{role.icon}</div>
                            <div className="text-sm font-semibold text-revtrack-text-primary">{role.label}</div>
                            <div className="text-xs text-revtrack-text-light text-center">{role.description}</div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Submit button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-revtrack-primary to-revtrack-secondary hover:from-revtrack-secondary hover:to-revtrack-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-revtrack-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 disabled:hover:scale-100 shadow-lg"
                  >
                    {isLoading && (
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {isLoading 
                      ? (isLogin ? 'Signing in...' : 'Creating account...') 
                      : (isLogin ? 'Sign In' : 'Create Account')
                    }
                  </button>
                </div>
              </form>

              {/* Back to home */}
              <div className="mt-8 text-center">
                <Link 
                  href="/" 
                  className="inline-flex items-center text-sm text-revtrack-text-light hover:text-revtrack-text-secondary transition-colors"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

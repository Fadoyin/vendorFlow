'use client'

import { useState } from 'react'
import Link from 'next/link'
import AuthGuard from '@/components/auth/AuthGuard'
import { useAuth } from '@/hooks/useAuth'

export default function Dashboard() {
  const { user, logout, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ), active: true, href: '/dashboard' },
    { id: 'vendors', name: 'Vendor Management', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ), href: '/dashboard/users' },
    { id: 'suppliers', name: 'Supplier Management', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ), href: '/dashboard/users' },
    { id: 'inventory', name: 'Inventory', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ), href: '/dashboard/inventory' },
    { id: 'orders', name: 'Orders', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ), href: '/dashboard/orders' },
    { id: 'payments', name: 'Payments', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ), href: '/dashboard/payments' },
    { id: 'forecasting', name: 'Forecasting', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ), href: '/dashboard/forecasting' },
    { id: 'settings', name: 'Settings', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ), href: '/dashboard/settings' }
  ]

  const criticalAlerts = [
    { item: 'Wireless Earbuds X', currentStock: 15, reorderPoint: 20, status: 'Low' },
    { item: 'Smart Home Hub 3.0', currentStock: 5, reorderPoint: 10, status: 'Critical' },
    { item: 'Ergonomic Office Chair', currentStock: 2, reorderPoint: 5, status: 'Critical' },
    { item: 'USB-C Adapters (Bulk)', currentStock: 40, reorderPoint: 50, status: 'Low' },
    { item: 'Portable SSD 1TB', currentStock: 25, reorderPoint: 30, status: 'Low' }
  ]

  const handleLogout = async () => {
    await logout()
  }



  return (
    <AuthGuard>
      <div className="min-h-screen bg-revtrack-background">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-revtrack-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-revtrack-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-revtrack-text-primary text-xl font-semibold">RevTrack</span>
            </div>
            
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search RevTrack..."
                  className="w-full px-4 py-2 pl-10 border border-revtrack-border rounded-lg focus:outline-none focus:ring-2 focus:ring-revtrack-primary focus:border-transparent bg-white"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-revtrack-text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="p-2 text-revtrack-text-secondary hover:text-revtrack-primary transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                  </svg>
                </button>
              </div>
              
              {/* User Menu */}
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 bg-revtrack-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  </div>
                  <span className="text-revtrack-text-primary font-medium">
                    {user?.firstName} {user?.lastName}
                  </span>
                  <svg className="w-4 h-4 text-revtrack-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-revtrack-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-1">
                    <Link href="/dashboard/profile" className="block px-4 py-2 text-sm text-revtrack-text-secondary hover:bg-gray-100">
                      Profile
                    </Link>
                    <Link href="/dashboard/settings" className="block px-4 py-2 text-sm text-revtrack-text-secondary hover:bg-gray-100">
                      Settings
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Left Sidebar */}
          <aside className="w-64 bg-white shadow-sm min-h-screen border-r border-revtrack-border">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-8 h-8 bg-revtrack-primary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-revtrack-text-primary text-xl font-semibold">RevTrack</span>
              </div>
            </div>
            
            <nav>
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center space-x-3 px-6 py-3 transition-colors ${
                    item.active 
                      ? 'revtrack-nav-item-active' 
                      : 'revtrack-nav-item'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-8">
            <h1 className="text-3xl font-bold text-revtrack-text-primary mb-8">Admin Dashboard Overview</h1>

            {/* Welcome Message */}
            <div className="mb-6 p-4 bg-revtrack-primary/10 rounded-lg border border-revtrack-primary/20">
              <h2 className="text-lg font-semibold text-revtrack-text-primary">
                Welcome back, {user?.firstName} {user?.lastName}!
              </h2>
              <p className="text-revtrack-text-secondary">
                You're logged in as an {user?.role} user. Here's your dashboard overview.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="revtrack-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-revtrack-text-secondary">Total Vendors</p>
                    <p className="text-3xl font-bold text-revtrack-text-primary">2,450</p>
                    <p className="text-sm text-revtrack-success flex items-center">
                      <span className="mr-1">↗</span>
                      12% increase
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-revtrack-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-revtrack-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="revtrack-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-revtrack-text-secondary">Active Suppliers</p>
                    <p className="text-3xl font-bold text-revtrack-text-primary">1,234</p>
                    <p className="text-sm text-revtrack-success flex items-center">
                      <span className="mr-1">↗</span>
                      8% increase
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-revtrack-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-revtrack-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="revtrack-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-revtrack-text-secondary">Total Orders</p>
                    <p className="text-3xl font-bold text-revtrack-text-primary">15,678</p>
                    <p className="text-sm text-revtrack-success flex items-center">
                      <span className="mr-1">↗</span>
                      23% increase
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-revtrack-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-revtrack-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="revtrack-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-revtrack-text-secondary">Revenue</p>
                    <p className="text-3xl font-bold text-revtrack-text-primary">$2.4M</p>
                    <p className="text-sm text-revtrack-success flex items-center">
                      <span className="mr-1">↗</span>
                      18% increase
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-revtrack-primary/10 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-revtrack-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts and Tables Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Field Bookings Breakdown */}
              <div className="revtrack-card p-6">
                <h3 className="text-lg font-semibold text-revtrack-text-primary mb-4">Field Bookings Breakdown</h3>
                <div className="flex items-center justify-center h-64 bg-revtrack-background rounded-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-revtrack-text-primary mb-2">$456.73M</div>
                    <div className="text-sm text-revtrack-text-light">Total</div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-revtrack-secondary rounded-full"></div>
                      <span className="text-sm text-revtrack-text-secondary">Renewal Bookings</span>
                    </div>
                    <span className="text-sm font-semibold text-revtrack-text-primary">$143.1M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-revtrack-accent rounded-full"></div>
                      <span className="text-sm text-revtrack-text-secondary">Cross Sell Bookings</span>
                    </div>
                    <span className="text-sm font-semibold text-revtrack-text-primary">$38.2M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-revtrack-primary rounded-full"></div>
                      <span className="text-sm text-revtrack-text-secondary">Add-On Bookings</span>
                    </div>
                    <span className="text-sm font-semibold text-revtrack-text-primary">$129.9M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-revtrack-text-light rounded-full"></div>
                      <span className="text-sm text-revtrack-text-secondary">Acquisition Bookings</span>
                    </div>
                    <span className="text-sm font-semibold text-revtrack-text-primary">$78.1M</span>
                  </div>
                </div>
              </div>

              {/* Sales Pipeline */}
              <div className="revtrack-card p-6">
                <h3 className="text-lg font-semibold text-revtrack-text-primary mb-4">Sales Pipeline</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Pending Renewal</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">3</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Proposal</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">20</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Prospect</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">1,289</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Engaged</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 h-3 bg-revtrack-success rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">12,100</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Build</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-28 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">5,682</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Recommend</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">388</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-revtrack-text-secondary">Closing</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 h-3 bg-revtrack-primary rounded"></div>
                      <span className="text-sm font-medium text-revtrack-text-primary">4,563</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Line Overview Table */}
            <div className="revtrack-card p-6">
              <h3 className="text-lg font-semibold text-revtrack-text-primary mb-4">Product Line Overview</h3>
              <div className="mb-4 flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-revtrack-secondary rounded-full"></div>
                  <span className="text-sm text-revtrack-text-secondary">Acquisition</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-revtrack-accent rounded-full"></div>
                  <span className="text-sm text-revtrack-text-secondary">Add-Ons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-revtrack-primary rounded-full"></div>
                  <span className="text-sm text-revtrack-text-secondary">Cross Sell</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-revtrack-text-light rounded-full"></div>
                  <span className="text-sm text-revtrack-text-secondary">Renewals</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-revtrack-border">
                      <th className="text-left py-3 px-4 font-medium text-revtrack-text-primary">Name</th>
                      <th className="text-right py-3 px-4 font-medium text-revtrack-text-primary cursor-pointer">
                        Acquisition
                        <svg className="inline w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-revtrack-text-primary cursor-pointer">
                        Add-Ons
                        <svg className="inline w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-revtrack-text-primary cursor-pointer">
                        Cross Sell
                        <svg className="inline w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-revtrack-text-primary cursor-pointer">
                        Renewals
                        <svg className="inline w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                      </th>
                      <th className="text-right py-3 px-4 font-medium text-revtrack-text-primary cursor-pointer">
                        Total
                        <svg className="inline w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                        </svg>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-revtrack-border">
                      <td className="py-3 px-4 font-medium text-revtrack-text-primary">Hiring</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$2M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$4M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$24M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$1M</td>
                      <td className="py-3 px-4 text-right font-bold text-revtrack-text-primary">$31M</td>
                    </tr>
                    <tr className="border-b border-revtrack-border">
                      <td className="py-3 px-4 font-medium text-revtrack-text-primary">Learning</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$1M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$5M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$32M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$2M</td>
                      <td className="py-3 px-4 text-right font-bold text-revtrack-text-primary">$40M</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-revtrack-text-primary">Engagement</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$1M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$3M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$20M</td>
                      <td className="py-3 px-4 text-right text-revtrack-text-primary">$1M</td>
                      <td className="py-3 px-4 text-right font-bold text-revtrack-text-primary">$25M</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Critical Alerts */}
            <div className="revtrack-card p-6">
              <h3 className="text-lg font-semibold text-revtrack-text-primary mb-4">Critical Stock Alerts</h3>
              <div className="space-y-3">
                {criticalAlerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-revtrack-background rounded-lg">
                    <div>
                      <p className="font-medium text-revtrack-text-primary">{alert.item}</p>
                      <p className="text-sm text-revtrack-text-secondary">
                        Current: {alert.currentStock} | Reorder Point: {alert.reorderPoint}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      alert.status === 'Critical' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '🏠', href: '/dashboard/vendor' },
    { id: 'inventory', name: 'Inventory', icon: '📦', href: '/dashboard/vendor/inventory' },
    { id: 'orders', name: 'Orders', icon: '🛒', href: '/dashboard/vendor/orders' },
    { id: 'forecasting', name: 'Forecasting', icon: '📈', href: '/dashboard/vendor/forecasting' },
    { id: 'payments', name: 'Payments & Subscription', icon: '💳', href: '/dashboard/vendor/payments' },
    { id: 'profile', name: 'Profile Settings', icon: '⚙️', href: '/dashboard/vendor/profile' }
  ]

  const topSuppliers = [
    {
      name: 'Alpha Logistics',
      metric: 'On-time Delivery: 98%',
      rating: 4.9,
      color: 'bg-pink-500'
    },
    {
      name: 'Beta Materials',
      metric: 'Quality Score: 95%',
      rating: 4.8,
      color: 'bg-emerald-400'
    },
    {
      name: 'Gamma Solutions',
      metric: 'Response Time: 1h',
      rating: 4.7,
      color: 'bg-yellow-400'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header - Dark Grey */}
      <header className="bg-gray-800 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">★</span>
            </div>
            <span className="text-white text-xl font-semibold">logo</span>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search VentureFlow..."
                className="w-full px-4 py-2 pl-10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white placeholder-gray-300"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">🔍</span>
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">👤</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">★</span>
              </div>
              <span className="text-blue-600 text-xl font-semibold">logo</span>
            </div>
          </div>
          
          <nav>
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-3 px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  item.id === activeTab 
                    ? 'bg-gray-100 text-gray-900 border-l-4 border-blue-500' 
                    : 'text-gray-700'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Vendor Dashboard</h1>

          {/* Top Row - Key Metrics (3 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Current Inventory Stock Levels */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Current Inventory Stock Levels</p>
                  <p className="text-3xl font-bold text-gray-900">8,450 Units</p>
                  <p className="text-sm text-green-600">25% increase from last month</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📦</span>
                </div>
              </div>
            </div>

            {/* Monthly Purchase Orders */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Monthly Purchase Orders</p>
                  <p className="text-3xl font-bold text-gray-900">128</p>
                  <p className="text-sm text-blue-600">15 new orders this week</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🛒</span>
                </div>
              </div>
            </div>

            {/* Outstanding Payments */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Outstanding Payments</p>
                  <p className="text-3xl font-bold text-gray-900">$7,800</p>
                  <p className="text-sm text-red-600">Due in the next 10 days</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📅</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row - Charts and Suppliers (2 Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Cost Forecast */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Cost Forecast</h3>
              <p className="text-sm text-gray-600 mb-6">Predicted operational costs for the next 12 months.</p>
              
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center relative">
                {/* Chart Area */}
                <div className="w-full h-full p-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                    <span>$30k</span>
                    <span>$23k</span>
                    <span>$15k</span>
                    <span>$8k</span>
                    <span>$0k</span>
                  </div>
                  
                  {/* Chart line */}
                  <div className="absolute left-12 top-4 bottom-4 right-4">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path
                        d="M0 20 L8 25 L16 30 L24 35 L32 40 L40 45 L48 50 L56 55 L64 60 L72 65 L80 70 L88 75 L96 80 L100 82"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        fill="none"
                      />
                      {/* Chart dots */}
                      <circle cx="0" cy="20" r="2" fill="#3B82F6" />
                      <circle cx="8" cy="25" r="2" fill="#3B82F6" />
                      <circle cx="16" cy="30" r="2" fill="#3B82F6" />
                      <circle cx="24" cy="35" r="2" fill="#3B82F6" />
                      <circle cx="32" cy="40" r="2" fill="#3B82F6" />
                      <circle cx="40" cy="45" r="2" fill="#3B82F6" />
                      <circle cx="48" cy="50" r="2" fill="#3B82F6" />
                      <circle cx="56" cy="55" r="2" fill="#3B82F6" />
                      <circle cx="64" cy="60" r="2" fill="#3B82F6" />
                      <circle cx="72" cy="65" r="2" fill="#3B82F6" />
                      <circle cx="80" cy="70" r="2" fill="#3B82F6" />
                      <circle cx="88" cy="75" r="2" fill="#3B82F6" />
                      <circle cx="96" cy="80" r="2" fill="#3B82F6" />
                      <circle cx="100" cy="82" r="2" fill="#3B82F6" />
                    </svg>
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-2 left-12 right-4 flex justify-between text-xs text-gray-500">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Dec</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Suppliers Performance */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Top Suppliers Performance</h3>
              <p className="text-sm text-gray-600 mb-6">Key metrics for your primary supply partners.</p>
              
              <div className="space-y-4">
                {topSuppliers.map((supplier, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${supplier.color} rounded-full`}></div>
                      <div>
                        <p className="font-medium text-gray-900">{supplier.name}</p>
                        <p className="text-sm text-gray-600">{supplier.metric}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-sm font-medium text-gray-900">{supplier.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 px-8">
        <div className="flex items-center justify-between">
          <div className="flex space-x-6 text-sm text-gray-600">
            <Link href="#" className="hover:text-blue-600">Product</Link>
            <Link href="#" className="hover:text-blue-600">Company</Link>
            <Link href="#" className="hover:text-blue-600">Legal</Link>
            <Link href="#" className="hover:text-blue-600">Contact Us</Link>
          </div>
          <div className="flex space-x-4">
            <Link href="#" className="text-gray-400 hover:text-blue-600">📘</Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">🐦</Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">💼</Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">🐙</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

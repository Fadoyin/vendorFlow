'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function VendorForecasting() {
  const [activeTab, setActiveTab] = useState('forecasting')
  const [timeRange, setTimeRange] = useState('12months')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '🏠', href: '/dashboard/vendor' },
    { id: 'inventory', name: 'Inventory', icon: '📦', href: '/dashboard/vendor/inventory' },
    { id: 'orders', name: 'Orders', icon: '🛒', href: '/dashboard/vendor/orders' },
    { id: 'forecasting', name: 'Forecasting', icon: '📈', href: '/dashboard/vendor/forecasting' },
    { id: 'payments', name: 'Payments & Subscription', icon: '💳', href: '/dashboard/vendor/payments' },
    { id: 'profile', name: 'Profile Settings', icon: '⚙️', href: '/dashboard/vendor/profile' }
  ]

  const forecastData = [
    { month: 'Jan', demand: 1200, supply: 1100, cost: 45000 },
    { month: 'Feb', demand: 1350, supply: 1250, cost: 48000 },
    { month: 'Mar', demand: 1100, supply: 1000, cost: 42000 },
    { month: 'Apr', demand: 1400, supply: 1300, cost: 52000 },
    { month: 'May', demand: 1600, supply: 1500, cost: 58000 },
    { month: 'Jun', demand: 1800, supply: 1700, cost: 65000 },
    { month: 'Jul', demand: 1700, supply: 1600, cost: 62000 },
    { month: 'Aug', demand: 1900, supply: 1800, cost: 70000 },
    { month: 'Sep', demand: 2100, supply: 2000, cost: 75000 },
    { month: 'Oct', demand: 2000, supply: 1900, cost: 72000 },
    { month: 'Nov', demand: 2200, supply: 2100, cost: 80000 },
    { month: 'Dec', demand: 2400, supply: 2300, cost: 85000 }
  ]

  const topProducts = [
    { name: 'Industrial Bearings', forecast: 850, trend: '+15%', confidence: 'High' },
    { name: 'Hydraulic Valves', forecast: 620, trend: '+8%', confidence: 'Medium' },
    { name: 'Precision Gaskets', forecast: 1200, trend: '+22%', confidence: 'High' },
    { name: 'Stainless Fasteners', forecast: 2100, trend: '+12%', confidence: 'Medium' },
    { name: 'High-Pressure Hoses', forecast: 480, trend: '+5%', confidence: 'Low' }
  ]

  const alerts = [
    { type: 'warning', message: 'Low stock alert: Industrial Bearings below threshold', time: '2 hours ago' },
    { type: 'info', message: 'Demand forecast updated for Q4 2024', time: '1 day ago' },
    { type: 'success', message: 'Supply chain optimization completed', time: '3 days ago' }
  ]

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'info':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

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
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Forecasting & Analytics</h1>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="6months">6 Months</option>
                <option value="12months">12 Months</option>
                <option value="18months">18 Months</option>
                <option value="24months">24 Months</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Generate Report
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Demand Forecast</p>
                  <p className="text-3xl font-bold text-gray-900">19.8K</p>
                  <p className="text-sm text-green-600">+12.5% from last period</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Supply Capacity</p>
                  <p className="text-3xl font-bold text-gray-900">18.9K</p>
                  <p className="text-sm text-blue-600">95.5% of demand</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🏭</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Forecast Accuracy</p>
                  <p className="text-3xl font-bold text-gray-900">87.2%</p>
                  <p className="text-sm text-green-600">+2.1% improvement</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Cost Projection</p>
                  <p className="text-3xl font-bold text-gray-900">$678K</p>
                  <p className="text-sm text-red-600">+8.3% from last period</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Demand vs Supply Chart */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Demand vs Supply Forecast</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center relative">
                <div className="w-full h-full p-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                    <span>2.5K</span>
                    <span>2.0K</span>
                    <span>1.5K</span>
                    <span>1.0K</span>
                    <span>0.5K</span>
                    <span>0K</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="absolute left-12 top-4 bottom-4 right-4">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Demand line */}
                      <path
                        d="M0 20 L8 25 L16 30 L24 35 L32 40 L40 45 L48 50 L56 55 L64 60 L72 65 L80 70 L88 75 L96 80 L100 82"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        fill="none"
                      />
                      {/* Supply line */}
                      <path
                        d="M0 22 L8 27 L16 32 L24 37 L32 42 L40 47 L48 52 L56 57 L64 62 L72 67 L80 72 L88 77 L96 82 L100 84"
                        stroke="#10B981"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="4"
                      />
                    </svg>
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-2 left-12 right-4 flex justify-between text-xs text-gray-500">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                  
                  {/* Legend */}
                  <div className="absolute top-2 right-2 flex space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Demand</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-600">Supply</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cost Forecast Chart */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Forecast Trend</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center relative">
                <div className="w-full h-full p-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                    <span>$90K</span>
                    <span>$70K</span>
                    <span>$50K</span>
                    <span>$30K</span>
                    <span>$10K</span>
                  </div>
                  
                  {/* Chart area */}
                  <div className="absolute left-12 top-4 bottom-4 right-4">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path
                        d="M0 40 L8 35 L16 30 L24 25 L32 20 L40 15 L48 10 L56 5 L64 0 L72 5 L80 10 L88 15 L96 20 L100 22"
                        stroke="#EF4444"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="absolute bottom-2 left-12 right-4 flex justify-between text-xs text-gray-500">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>May</span>
                    <span>Jul</span>
                    <span>Sep</span>
                    <span>Nov</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Forecasts and Alerts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Top Products Forecast */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products Forecast</h3>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-yellow-500' : 
                        index === 3 ? 'bg-purple-500' : 'bg-gray-500'
                      } rounded-full`}></div>
                      <div>
                        <p className="font-medium text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.forecast} units</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-600">{product.trend}</p>
                      <p className="text-xs text-gray-500">{product.confidence}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts and Notifications */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Forecasting Alerts</h3>
              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${getAlertColor(alert.type)}`}>
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium">{alert.message}</p>
                      <span className="text-xs opacity-75">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                View All Alerts
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3">
            <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
              Export Data
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Update Forecasts
            </button>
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

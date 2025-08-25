'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ForecastingOverview() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateRange, setDateRange] = useState('Jul 25, 2025 - Aug 24, 2025')

  const criticalAlerts = [
    {
      type: 'Stockout Risk',
      icon: '🔴',
      message: 'Stockout risk for Product X in 3 days. Reorder now!',
      color: 'text-red-600'
    },
    {
      type: 'Cost Variance',
      icon: '🟠',
      message: 'Cost variance for Q3 increased by 15%. Review projections.',
      color: 'text-orange-600'
    },
    {
      type: 'Demand Exceeded',
      icon: '↗️',
      message: 'Demand for new product launch exceeded initial forecast by 20%.',
      color: 'text-blue-600'
    }
  ]

  const productDemandData = [
    { name: 'Widget X', category: 'Product A', demand: 300 },
    { name: 'Unnamed Product', category: 'Product A', demand: 200 },
    { name: 'Doodad Z', category: 'Product A', demand: 450 },
    { name: 'Unnamed Product', category: 'Product B', demand: 280 },
    { name: 'Contraption', category: 'Product B', demand: 350 }
  ]

  const inventoryCategories = [
    { name: 'Electronics', value: 35, color: 'bg-blue-500' },
    { name: 'Apparel', value: 25, color: 'bg-green-500' },
    { name: 'Home Goods', value: 20, color: 'bg-purple-500' },
    { name: 'Books', value: 15, color: 'bg-emerald-400' },
    { name: 'Services', value: 5, color: 'bg-yellow-400' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">★</span>
            </div>
            <span className="text-blue-600 text-xl font-semibold">logo</span>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Forecasting Data..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="apparel">Apparel</option>
              <option value="home-goods">Home Goods</option>
              <option value="books">Books</option>
              <option value="services">Services</option>
            </select>
            
            <div className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg">
              <span className="text-gray-400">📅</span>
              <span className="text-sm text-gray-600">{dateRange}</span>
            </div>
            
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Apply Filters
            </button>
            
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
            <Link href="/dashboard" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">📊</span>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">👥</span>
              <span className="font-medium">Vendor Management</span>
            </Link>
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">🚚</span>
              <span className="font-medium">Supplier Management</span>
            </Link>
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">📦</span>
              <span className="font-medium">Inventory</span>
            </Link>
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">📋</span>
              <span className="font-medium">Orders</span>
            </Link>
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">💳</span>
              <span className="font-medium">Payments</span>
            </Link>
            <Link href="/dashboard/forecasting" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
              <span className="text-lg">📈</span>
              <span className="font-medium">Forecasting</span>
            </Link>
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">⚙️</span>
              <span className="font-medium">Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Forecasting Overview</h1>

          {/* Top Row - Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Projected vs. Actual Costs */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Projected vs. Actual Costs</h3>
              <p className="text-sm text-gray-600 mb-6">Comparison of forecast against real spending over time.</p>
              
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center relative">
                {/* Chart Area */}
                <div className="w-full h-full p-4">
                  {/* Y-axis labels */}
                  <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                    <span>$60k</span>
                    <span>$45k</span>
                    <span>$30k</span>
                    <span>$15k</span>
                    <span>$0k</span>
                  </div>
                  
                  {/* Chart lines */}
                  <div className="absolute left-12 top-4 bottom-4 right-4">
                    {/* Projected line (blue) */}
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path
                        d="M0 75 L20 70 L40 60 L60 50 L80 40 L100 35"
                        stroke="#3B82F6"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                    
                    {/* Actual line (green) */}
                    <svg className="w-full h-full absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path
                        d="M0 78 L20 68 L40 58 L60 48 L80 38 L100 32"
                        stroke="#10B981"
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
                    <span>Dec</span>
                  </div>
                </div>
                
                {/* Legend */}
                <div className="absolute bottom-4 right-4 flex space-x-4 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-gray-600">Projected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-gray-600">Actual</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top 5 Product Demand Trends */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Top 5 Product Demand Trends</h3>
              <p className="text-sm text-gray-600 mb-6">Demand forecast for high-impact products.</p>
              
              <div className="h-64 bg-gray-50 rounded-lg p-4">
                {/* Chart Area */}
                <div className="h-full flex items-end justify-center space-x-8">
                  {productDemandData.map((product, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-8 bg-gray-800 rounded-t-sm"
                          style={{ height: `${(product.demand / 450) * 120}px` }}
                        ></div>
                        <span className="text-xs text-gray-600 mt-1 text-center max-w-16">
                          {product.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">{product.category}</span>
                    </div>
                  ))}
                </div>
                
                {/* Y-axis labels */}
                <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-between text-xs text-gray-500">
                  <span>600</span>
                  <span>450</span>
                  <span>300</span>
                  <span>150</span>
                  <span>0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row - Charts and Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Inventory Value Distribution */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Inventory Value Distribution by Category</h3>
              <p className="text-sm text-gray-600 mb-6">Breakdown of inventory value across different categories.</p>
              
              <div className="flex items-center justify-center mb-4">
                {/* Donut Chart */}
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {inventoryCategories.map((category, index) => {
                      const circumference = 2 * Math.PI * 40;
                      const strokeDasharray = (category.value / 100) * circumference;
                      const strokeDashoffset = circumference - strokeDasharray;
                      const rotation = index === 0 ? 0 : 
                        inventoryCategories.slice(0, index).reduce((acc, cat) => acc + (cat.value / 100) * 360, 0);
                      
                      return (
                        <circle
                          key={category.name}
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={category.color.replace('bg-', '')}
                          strokeWidth="8"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          transform={`rotate(${rotation} 50 50)`}
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>
              
              {/* Legend */}
              <div className="space-y-2">
                {inventoryCategories.map((category) => (
                  <div key={category.name} className="flex items-center space-x-2">
                    <div className={`w-3 h-3 ${category.color} rounded-full`}></div>
                    <span className="text-sm text-gray-600">{category.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Forecast Alerts */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical Forecast Alerts</h3>
              
              <div className="space-y-4">
                {criticalAlerts.map((alert, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <span className="text-lg">{alert.icon}</span>
                    <p className={`text-sm ${alert.color}`}>{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Forecasting Summary */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Forecasting Summary</h3>
              <p className="text-sm text-gray-600 mb-6">Key metrics and insights from recent forecasts.</p>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Overall Cost Variance</span>
                    <span className="text-green-500">↗️</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">5.2%</div>
                  <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    Positive Trend
                  </span>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Average Demand Growth</span>
                    <span className="text-green-500">↗️</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">7.8%</div>
                  <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    Strong Performance
                  </span>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Next Review Date</span>
                  <div className="text-lg font-semibold text-gray-900">September 7th, 2025</div>
                </div>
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
            <Link href="#" className="hover:text-blue-600">💼</Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">🐙</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function OrderManagement() {
  const [orderIdFilter, setOrderIdFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [vendorFilter, setVendorFilter] = useState('')
  const [dateRangeFilter, setDateRangeFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const orders = [
    {
      id: 'VF001',
      orderDate: '2024-07-28',
      vendor: 'Global Suppliers',
      items: 5,
      totalAmount: 1250.00,
      status: 'Delivered',
      progress: ['placed', 'confirmed', 'shipped', 'delivered']
    },
    {
      id: 'VF002',
      orderDate: '2024-07-27',
      vendor: 'Tech Innovators',
      items: 3,
      totalAmount: 890.50,
      status: 'Shipped',
      progress: ['placed', 'confirmed', 'shipped']
    },
    {
      id: 'VF003',
      orderDate: '2024-07-26',
      vendor: 'Component Craft',
      items: 8,
      totalAmount: 2100.00,
      status: 'Confirmed',
      progress: ['placed', 'confirmed']
    },
    {
      id: 'VF004',
      orderDate: '2024-07-25',
      vendor: 'Material Master',
      items: 2,
      totalAmount: 450.00,
      status: 'Placed',
      progress: ['placed']
    },
    {
      id: 'VF005',
      orderDate: '2024-07-24',
      vendor: 'Tooling Titans',
      items: 6,
      totalAmount: 1800.00,
      status: 'Shipped',
      progress: ['placed', 'confirmed', 'shipped']
    },
    {
      id: 'VF006',
      orderDate: '2024-07-23',
      vendor: 'Pioneer Parts',
      items: 4,
      totalAmount: 1200.00,
      status: 'Cancelled',
      progress: []
    },
    {
      id: 'VF007',
      orderDate: '2024-07-22',
      vendor: 'Rapid Logistics',
      items: 7,
      totalAmount: 950.00,
      status: 'Delivered',
      progress: ['placed', 'confirmed', 'shipped', 'delivered']
    },
    {
      id: 'VF008',
      orderDate: '2024-07-21',
      vendor: 'Innovative Components',
      items: 3,
      totalAmount: 675.00,
      status: 'Confirmed',
      progress: ['placed', 'confirmed']
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800'
      case 'Shipped':
        return 'bg-blue-100 text-blue-800'
      case 'Confirmed':
        return 'bg-emerald-100 text-emerald-800'
      case 'Placed':
        return 'bg-gray-100 text-gray-800'
      case 'Cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getProgressSteps = () => {
    return [
      { key: 'placed', label: 'Placed', icon: '📋' },
      { key: 'confirmed', label: 'Confirmed', icon: '✅' },
      { key: 'shipped', label: 'Shipped', icon: '🚚' },
      { key: 'delivered', label: 'Delivered', icon: '🎯' }
    ]
  }

  const itemsPerPage = 8
  const totalPages = Math.ceil(orders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentOrders = orders.slice(startIndex, endIndex)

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
                placeholder="Search orders..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
              <span className="text-gray-600">🔔</span>
            </button>
            <button className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
              <span className="text-gray-600">❓</span>
            </button>
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">👤</span>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
              <span>+</span>
              <span>Create New Order</span>
            </button>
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
            <Link href="/dashboard/inventory" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">📦</span>
              <span className="font-medium">Inventory</span>
            </Link>
            <Link href="/dashboard/orders" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
              <span className="text-lg">📋</span>
              <span className="font-medium">Orders</span>
            </Link>
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <span className="text-lg">💳</span>
              <span className="font-medium">Payments</span>
            </Link>
            <Link href="/dashboard/forecasting" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Order Management</h1>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-3xl font-bold text-gray-900">128</p>
                  <p className="text-sm text-green-600">+20.1% from last month</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📦</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Confirmation</p>
                  <p className="text-3xl font-bold text-gray-900">1</p>
                  <p className="text-sm text-gray-600">Awaiting vendor confirmation</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⏰</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Transit</p>
                  <p className="text-3xl font-bold text-gray-900">1</p>
                  <p className="text-sm text-gray-600">Currently on the way to destination</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🚚</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivered Today</p>
                  <p className="text-3xl font-bold text-gray-900">1</p>
                  <p className="text-sm text-gray-600">Successfully completed orders</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✅</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Filters */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Filters</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Order ID</label>
                <input
                  type="text"
                  placeholder="e.g., VF001"
                  value={orderIdFilter}
                  onChange={(e) => setOrderIdFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Status</option>
                  <option value="placed">Placed</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vendor/Supplier</label>
                <input
                  type="text"
                  placeholder="e.g., Global Suppliers"
                  value={vendorFilter}
                  onChange={(e) => setVendorFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <input
                  type="text"
                  placeholder="Select date range"
                  value={dateRangeFilter}
                  onChange={(e) => setDateRangeFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <span>🔍</span>
                <span>Apply Filters</span>
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                <span>🔄</span>
                <span>Clear Filters</span>
              </button>
            </div>
          </div>

          {/* All Orders Table */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">All Orders</h3>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                <span>⬇️</span>
                <span>Export Data</span>
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Order ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Order Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Vendor/Supplier</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Items</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Total Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Progress</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">{order.id}</td>
                      <td className="py-3 px-4 text-gray-700">{order.orderDate}</td>
                      <td className="py-3 px-4 text-gray-700">{order.vendor}</td>
                      <td className="py-3 px-4 text-gray-700">{order.items}</td>
                      <td className="py-3 px-4 text-gray-700">${order.totalAmount.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-1">
                          {getProgressSteps().map((step) => (
                            <div
                              key={step.key}
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                                order.progress.includes(step.key)
                                  ? 'bg-green-100 text-green-600'
                                  : 'bg-gray-100 text-gray-400'
                              }`}
                              title={step.label}
                            >
                              {order.progress.includes(step.key) ? '✓' : step.icon}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View Detail
                          </button>
                          {order.status !== 'Cancelled' && (
                            <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                              Manage
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1}-{endIndex} of {orders.length} orders
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <div className="flex space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 text-sm border rounded ${
                        page === currentPage
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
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

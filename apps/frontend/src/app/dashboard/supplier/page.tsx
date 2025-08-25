'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SupplierDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊', href: '/dashboard/supplier' },
    { id: 'orders', name: 'Orders', icon: '🚚', href: '/dashboard/supplier/orders' },
    { id: 'profile', name: 'Profile Settings', icon: '⚙️', href: '/dashboard/supplier/profile' }
  ]

  const recentOrders = [
    {
      id: 'ORD00105',
      item: 'Industrial Bearings - Large',
      status: 'Pending',
      date: '2024-07-28'
    },
    {
      id: 'ORD00104',
      item: 'Heavy Duty Valves (Set of 4)',
      status: 'Confirmed',
      date: '2024-07-27'
    },
    {
      id: 'ORD00103',
      item: 'Precision Gaskets (Pack of 100)',
      status: 'In Transit',
      date: '2024-07-26'
    },
    {
      id: 'ORD00102',
      item: 'Stainless Steel Fasteners (Bulk)',
      status: 'Delivered',
      date: '2024-07-25'
    },
    {
      id: 'ORD00101',
      item: 'High-Pressure Hoses (100m Roll)',
      status: 'Confirmed',
      date: '2024-07-24'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-orange-100 text-orange-800'
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'In Transit':
        return 'bg-green-100 text-green-800'
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800'
      default:
        return 'bg-gray-100 text-gray-800'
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
            <button className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors">
              <span className="text-gray-300">🔔</span>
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
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-3 px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  item.id === activeTab 
                    ? 'bg-gray-100 text-gray-900' 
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Supplier Dashboard</h1>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Orders Pending Confirmation */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Orders Pending Confirmation</p>
                  <p className="text-3xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-red-600">↘ 8% from previous period</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📦</span>
                </div>
              </div>
            </div>

            {/* Orders in Transit */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Orders in Transit</p>
                  <p className="text-3xl font-bold text-gray-900">45</p>
                  <p className="text-sm text-green-600">↗ 5% from previous period</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🚚</span>
                </div>
              </div>
            </div>

            {/* Fulfillment Rate */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Fulfillment Rate</p>
                  <p className="text-3xl font-bold text-gray-900">98.2%</p>
                  <p className="text-sm text-green-600">↗ 0.1% from previous period</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📈</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Order Activities */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Recent Order Activities</h2>
                <p className="text-sm text-gray-600">Latest Orders</p>
              </div>
              <Link 
                href="/dashboard/supplier/orders" 
                className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
              >
                View All Orders
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Order ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Item</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, index) => (
                    <tr key={index} className="border-b border-gray-100 last:border-b-0">
                      <td className="py-3 px-4 font-medium text-gray-900">{order.id}</td>
                      <td className="py-3 px-4 text-gray-700">{order.item}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <Link href="#" className="text-gray-400 hover:text-blue-600">🔖</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

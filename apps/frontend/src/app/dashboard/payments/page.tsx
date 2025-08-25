'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PaymentsOverview() {
  const [activeTab, setActiveTab] = useState('payments')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊', href: '/dashboard' },
    { id: 'vendors', name: 'Vendor Management', icon: '👥', href: '/dashboard/users' },
    { id: 'suppliers', name: 'Supplier Management', icon: '🚚', href: '/dashboard/users' },
    { id: 'inventory', name: 'Inventory', icon: '📦', href: '/dashboard/inventory' },
    { id: 'orders', name: 'Orders', icon: '📋', href: '/dashboard/orders' },
    { id: 'payments', name: 'Payments', icon: '💳', href: '/dashboard/payments' },
    { id: 'forecasting', name: 'Forecasting', icon: '📈', href: '/dashboard/forecasting' },
    { id: 'settings', name: 'Settings', icon: '⚙️', href: '/dashboard/settings' }
  ]

  const paymentHistory = [
    { id: 'TXN789012', date: 'July 15, 2024', amount: '$499.00', status: 'Paid' },
    { id: 'TXN678901', date: 'June 15, 2024', amount: '$499.00', status: 'Paid' },
    { id: 'TXN567890', date: 'May 15, 2024', amount: '$499.00', status: 'Paid' },
    { id: 'TXN456789', date: 'April 15, 2024', amount: '$499.00', status: 'Pending' },
    { id: 'TXN345678', date: 'March 15, 2024', amount: '$499.00', status: 'Paid' },
    { id: 'TXN234567', date: 'February 15, 2024', amount: '$499.00', status: 'Failed' },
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
                placeholder="Search Payment History..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
          <div className="flex items-center space-x-3 px-6 py-4">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">★</span>
            </div>
            <span className="text-blue-600 text-xl font-semibold">logo</span>
          </div>
          <nav className="mt-4">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                  item.id === activeTab ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Payments Overview</h1>

          {/* Current Subscription Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="flex items-center mb-4">
              <span className="text-2xl text-gray-700 mr-2">$</span>
              <h2 className="text-xl font-bold text-gray-900">Current Subscription</h2>
            </div>
            <p className="text-sm text-gray-600 mb-6">Your current plan and billing information.</p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8">
              <div className="col-span-1">
                <p className="text-sm text-gray-600">Plan:</p>
                <p className="text-base font-medium text-gray-900">Enterprise Pro</p>
              </div>
              <div className="col-span-1 text-right">
                <p className="text-sm text-gray-600">Billing Cycle:</p>
                <p className="text-base font-medium text-gray-900">Monthly</p>
              </div>
              <div className="col-span-1">
                <p className="text-sm text-gray-600">Renewal Date:</p>
                <p className="text-base font-medium text-gray-900">August 15, 2024</p>
              </div>
              <div className="col-span-1 text-right">
                <p className="text-sm text-gray-600">Monthly Price:</p>
                <p className="text-base font-bold text-gray-900">$499.00</p>
              </div>
            </div>

            <button className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
              <span className="mr-2">🔄</span>
              Manage Subscription
            </button>
          </div>

          {/* Payment History Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <span className="text-2xl text-gray-700 mr-2">💳</span>
                <h2 className="text-xl font-bold text-gray-900">Payment History</h2>
              </div>
              <button className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                View All
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Transaction ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentHistory.map((payment, index) => (
                    <tr key={index} className="border-b border-gray-100 last:border-b-0">
                      <td className="py-3 px-4 font-medium text-gray-900">{payment.id}</td>
                      <td className="py-3 px-4 text-gray-700">{payment.date}</td>
                      <td className="py-3 px-4 text-gray-700">{payment.amount}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                          payment.status === 'Paid' 
                            ? 'bg-green-100 text-green-800' 
                            : payment.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Link href="#" className="flex items-center text-blue-600 hover:underline">
                          <span className="mr-1">📄</span> View
                        </Link>
                      </td>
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
            <Link href="#" className="text-gray-400 hover:text-blue-600">🐙</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

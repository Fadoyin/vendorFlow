'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function VendorPayments() {
  const [activeTab, setActiveTab] = useState('payments')
  const [paymentMethod, setPaymentMethod] = useState('credit_card')

  const navigationItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '🏠', href: '/dashboard/vendor' },
    { id: 'inventory', name: 'Inventory', icon: '📦', href: '/dashboard/vendor/inventory' },
    { id: 'orders', name: 'Orders', icon: '🛒', href: '/dashboard/vendor/orders' },
    { id: 'forecasting', name: 'Forecasting', icon: '📈', href: '/dashboard/vendor/forecasting' },
    { id: 'payments', name: 'Payments & Subscription', icon: '💳', href: '/dashboard/vendor/payments' },
    { id: 'profile', name: 'Profile Settings', icon: '⚙️', href: '/dashboard/vendor/profile' }
  ]

  const paymentHistory = [
    { id: 'TXN001', date: 'July 15, 2024', amount: 299.00, status: 'Paid', type: 'Subscription' },
    { id: 'TXN002', date: 'June 15, 2024', amount: 299.00, status: 'Paid', type: 'Subscription' },
    { id: 'TXN003', date: 'May 15, 2024', amount: 299.00, status: 'Paid', type: 'Subscription' },
    { id: 'TXN004', date: 'April 15, 2024', amount: 299.00, status: 'Paid', type: 'Subscription' },
    { id: 'TXN005', date: 'March 15, 2024', amount: 299.00, status: 'Paid', type: 'Subscription' }
  ]

  const upcomingPayments = [
    { date: 'August 15, 2024', amount: 299.00, status: 'Upcoming' },
    { date: 'September 15, 2024', amount: 299.00, status: 'Upcoming' },
    { date: 'October 15, 2024', amount: 299.00, status: 'Upcoming' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-800'
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'Failed':
        return 'bg-red-100 text-red-800'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Payments & Subscription</h1>

          {/* Current Subscription Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="flex items-center mb-4">
              <span className="text-2xl text-gray-700 mr-2">💳</span>
              <h2 className="text-xl font-bold text-gray-900">Current Subscription</h2>
            </div>
            <p className="text-sm text-gray-600 mb-6">Your current plan and billing information.</p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8">
              <div className="col-span-1">
                <p className="text-sm text-gray-600">Plan:</p>
                <p className="text-base font-medium text-gray-900">Vendor Pro</p>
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
                <p className="text-base font-bold text-gray-900">$299.00</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
                <span className="mr-2">🔄</span>
                Manage Subscription
              </button>
              <button className="flex items-center justify-center px-6 py-2 bg-gray-100 text-gray-700 rounded-lg shadow-sm hover:bg-gray-200 transition-colors">
                <span className="mr-2">📊</span>
                View Usage
              </button>
            </div>
          </div>

          {/* Payment Method Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment Method</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="credit_card"
                  name="paymentMethod"
                  value="credit_card"
                  checked={paymentMethod === 'credit_card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="credit_card" className="flex items-center space-x-3 cursor-pointer">
                  <span className="text-lg">💳</span>
                  <span className="text-sm font-medium text-gray-700">Credit Card ending in 4242</span>
                </label>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  id="bank_transfer"
                  name="paymentMethod"
                  value="bank_transfer"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="bank_transfer" className="flex items-center space-x-3 cursor-pointer">
                  <span className="text-lg">🏦</span>
                  <span className="text-sm font-medium text-gray-700">Bank Transfer</span>
                </label>
              </div>
            </div>
            
            <button className="px-4 py-2 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              Update Payment Method
            </button>
          </div>

          {/* Upcoming Payments Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Upcoming Payments</h2>
            
            <div className="space-y-3">
              {upcomingPayments.map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">📅</span>
                    <div>
                      <p className="font-medium text-gray-900">{payment.date}</p>
                      <p className="text-sm text-gray-600">Monthly subscription renewal</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">${payment.amount.toFixed(2)}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment History Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <span className="text-2xl text-gray-700 mr-2">📋</span>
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
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentHistory.map((payment) => (
                    <tr key={payment.id} className="border-b border-gray-100 last:border-b-0">
                      <td className="py-3 px-4 font-medium text-gray-900">{payment.id}</td>
                      <td className="py-3 px-4 text-gray-700">{payment.date}</td>
                      <td className="py-3 px-4 text-gray-700">${payment.amount.toFixed(2)}</td>
                      <td className="py-3 px-4 text-gray-700">{payment.type}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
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
            <Link href="#" className="hover:text-blue-600">💼</Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">🐙</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

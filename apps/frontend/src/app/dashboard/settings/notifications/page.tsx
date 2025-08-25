'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function NotificationSettings() {
  const [activeTab, setActiveTab] = useState('notifications')
  
  // Email notification states
  const [lowStockEmail, setLowStockEmail] = useState(true)
  const [newOrderEmail, setNewOrderEmail] = useState(false)
  const [paymentEmail, setPaymentEmail] = useState(true)
  const [emailFrequency, setEmailFrequency] = useState('instant')
  
  // SMS notification states
  const [lowStockSMS, setLowStockSMS] = useState(false)
  const [newOrderSMS, setNewOrderSMS] = useState(true)
  const [smsFrequency, setSmsFrequency] = useState('daily')
  
  // Custom alert rules
  const [eventType, setEventType] = useState('')
  const [condition, setCondition] = useState('')
  const [notifyVia, setNotifyVia] = useState('')

  const navigationItems = [
    { id: 'account', name: 'Account Settings', icon: '👤', href: '/dashboard/settings' },
    { id: 'organization', name: 'Organization Settings', icon: '💼', href: '/dashboard/settings/organization' },
    { id: 'users', name: 'User Management', icon: '👥', href: '/dashboard/settings/users' },
    { id: 'system', name: 'System Preferences', icon: '⚙️', href: '/dashboard/settings/system' },
    { id: 'notifications', name: 'Notification Settings', icon: '🔔', href: '/dashboard/settings/notifications' }
  ]

  const handleAddRule = () => {
    // Handle adding custom rule logic here
    console.log('Adding rule:', { eventType, condition, notifyVia })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg font-bold">★</span>
            </div>
            <span className="text-blue-600 text-xl font-semibold">InvntryFlow</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">🔍</span>
            <div className="w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center">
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
              <span className="text-blue-600 text-xl font-semibold">InvntryFlow</span>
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
                <span className={`text-lg ${item.id === activeTab ? 'text-blue-600' : 'text-gray-600'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Notification Settings</h1>

          {/* Email Notifications Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Email Notifications</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Low Stock Alerts</span>
                <button
                  onClick={() => setLowStockEmail(!lowStockEmail)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    lowStockEmail ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      lowStockEmail ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">New Order Alerts</span>
                <button
                  onClick={() => setNewOrderEmail(!newOrderEmail)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    newOrderEmail ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      newOrderEmail ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Payment Alerts</span>
                <button
                  onClick={() => setPaymentEmail(!paymentEmail)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    paymentEmail ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      paymentEmail ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Notification Frequency</p>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="emailFrequency"
                    value="instant"
                    checked={emailFrequency === 'instant'}
                    onChange={(e) => setEmailFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Instant</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="emailFrequency"
                    value="daily"
                    checked={emailFrequency === 'daily'}
                    onChange={(e) => setEmailFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Daily</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="emailFrequency"
                    value="weekly"
                    checked={emailFrequency === 'weekly'}
                    onChange={(e) => setEmailFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Weekly</span>
                </label>
              </div>
            </div>
          </div>

          {/* SMS Notifications Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">SMS Notifications</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Low Stock Alerts</span>
                <button
                  onClick={() => setLowStockSMS(!lowStockSMS)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    lowStockSMS ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      lowStockSMS ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">New Order Alerts</span>
                <button
                  onClick={() => setNewOrderSMS(!newOrderSMS)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    newOrderSMS ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      newOrderSMS ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Notification Frequency</p>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="smsFrequency"
                    value="instant"
                    checked={smsFrequency === 'instant'}
                    onChange={(e) => setSmsFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Instant</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="smsFrequency"
                    value="daily"
                    checked={smsFrequency === 'daily'}
                    onChange={(e) => setSmsFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Daily</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="smsFrequency"
                    value="weekly"
                    checked={smsFrequency === 'weekly'}
                    onChange={(e) => setSmsFrequency(e.target.value)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Weekly</span>
                </label>
              </div>
            </div>
          </div>

          {/* Custom Alert Rules Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Custom Alert Rules</h2>
            
            <p className="text-sm text-gray-600 mb-6">
              Create specific rules for notifications based on your needs.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Event</option>
                  <option value="inventory">Inventory Change</option>
                  <option value="order">Order Status</option>
                  <option value="payment">Payment Event</option>
                  <option value="user">User Activity</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                <input
                  type="text"
                  placeholder="e.g., Value > 100"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notify Via</label>
                <select
                  value={notifyVia}
                  onChange={(e) => setNotifyVia(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Channel</option>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="both">Both</option>
                </select>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <button
                onClick={handleAddRule}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Rule
              </button>
              <p className="text-sm text-gray-500">No custom rules currently set up.</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3">
            <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
              Cancel
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Save Changes
            </button>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 px-8">
        <div className="flex items-center justify-between">
          <div className="flex space-x-6 text-sm text-gray-600">
            <Link href="#" className="hover:text-blue-600">Company</Link>
            <Link href="#" className="hover:text-blue-600">Resources</Link>
            <Link href="#" className="hover:text-blue-600">Legal</Link>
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

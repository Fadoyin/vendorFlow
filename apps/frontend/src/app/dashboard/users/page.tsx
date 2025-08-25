'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const vendorAccounts = [
    {
      name: 'Tech Innovators Inc.',
      email: 'contact@techinnovators.com',
      contactPerson: 'Alice Smith',
      role: 'Primary Vendor',
      status: 'Active',
      lastLogin: '2024-07-28'
    },
    {
      name: 'Global Supply Solutions',
      email: 'info@globalsupply.net',
      contactPerson: 'Bob Johnson',
      role: 'Secondary Vendor',
      status: 'Inactive',
      lastLogin: '2024-06-15'
    },
    {
      name: 'Pioneer Parts Co.',
      email: 'sales@pioneerparts.com',
      contactPerson: 'Carol Davis',
      role: 'Primary Vendor',
      status: 'Active',
      lastLogin: '2024-07-25'
    },
    {
      name: 'Rapid Logistics Group',
      email: 'info@rapidlogistics.com',
      contactPerson: 'David Wilson',
      role: 'Secondary Vendor',
      status: 'Active',
      lastLogin: '2024-07-26'
    },
    {
      name: 'Innovative Components LLC',
      email: 'orders@innovativecomp.com',
      contactPerson: 'Eva Brown',
      role: 'Primary Vendor',
      status: 'Pending',
      lastLogin: '2024-07-20'
    }
  ]

  const supplierAccounts = [
    {
      name: 'Material Master Corp.',
      email: 'orders@materialmaster.com',
      contactPerson: 'Fiona Green',
      role: 'Raw Material',
      status: 'Active',
      lastActivity: '2024-07-27'
    },
    {
      name: 'Component Craft Ltd.',
      email: 'customer@componentcraft.co',
      contactPerson: 'George White',
      role: 'Electronics',
      status: 'Active',
      lastActivity: '2024-07-29'
    },
    {
      name: 'Tooling Titans LLC',
      email: 'sales@toolingtitans.com',
      contactPerson: 'Henry Taylor',
      role: 'Raw Material',
      status: 'Active',
      lastActivity: '2024-07-28'
    },
    {
      name: 'Packaging Pro Inc.',
      email: 'info@packagingpro.net',
      contactPerson: 'Iris Martinez',
      role: 'Electronics',
      status: 'Inactive',
      lastActivity: '2024-07-15'
    },
    {
      name: 'Assembly Aces Group',
      email: 'orders@assemblyaces.com',
      contactPerson: 'Jack Anderson',
      role: 'Raw Material',
      status: 'Pending',
      lastActivity: '2024-07-22'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800'
      case 'Inactive':
        return 'bg-red-100 text-red-800'
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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
            <span className="text-blue-600 text-xl font-semibold">VentureFlow</span>
          </div>
          
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Users..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-gray-600">🔍</span>
            </div>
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
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
              <span className="text-lg">👥</span>
              <span className="font-medium">Vendor Management</span>
            </Link>
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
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
            <Link href="#" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
            <p className="text-gray-600">Manage vendors and suppliers within your VentureFlow account. Control roles, status, and access for all users.</p>
          </div>

          {/* Action Bar */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400">🔍</span>
                  </div>
                </div>
                
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Filter by Role</option>
                  <option value="primary">Primary Vendor</option>
                  <option value="secondary">Secondary Vendor</option>
                  <option value="raw-material">Raw Material</option>
                  <option value="electronics">Electronics</option>
                </select>
                
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">Filter by Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <span>👤</span>
                <span>+ Add New User</span>
              </button>
            </div>
          </div>

          {/* Vendor Accounts */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Vendor Accounts</h2>
              <p className="text-gray-600">Overview of all registered vendors and their details.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Vendor Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Contact Person</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Last Login</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorAccounts.map((vendor, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">{vendor.name}</td>
                      <td className="py-3 px-4 text-gray-700">{vendor.email}</td>
                      <td className="py-3 px-4 text-gray-700">{vendor.contactPerson}</td>
                      <td className="py-3 px-4 text-gray-700">{vendor.role}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(vendor.status)}`}>
                          {vendor.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{vendor.lastLogin}</td>
                      <td className="py-3 px-4">
                        <button className="text-gray-400 hover:text-gray-600">
                          ⋯
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Supplier Accounts */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Supplier Accounts</h2>
              <p className="text-gray-600">Overview of all registered suppliers and their details.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Supplier Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Contact Person</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Last Activity</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {supplierAccounts.map((supplier, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">{supplier.name}</td>
                      <td className="py-3 px-4 text-gray-700">{supplier.email}</td>
                      <td className="py-3 px-4 text-gray-700">{supplier.contactPerson}</td>
                      <td className="py-3 px-4 text-gray-700">{supplier.role}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(supplier.status)}`}>
                          {supplier.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{supplier.lastActivity}</td>
                      <td className="py-3 px-4">
                        <button className="text-gray-400 hover:text-gray-600">
                          ⋯
                        </button>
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

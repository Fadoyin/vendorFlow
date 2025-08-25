'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function InventoryManagement() {
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const inventoryItems = [
    {
      id: 1,
      name: 'Laptop Pro 15',
      sku: 'LTP15-SIL-256',
      stock: 120,
      unitCost: 1200.00,
      status: 'In Stock',
      image: '💻',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      sku: 'WLM-BLK-001',
      stock: 35,
      unitCost: 25.50,
      status: 'Low Stock',
      image: '🖱️',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      sku: 'MKB-BLU-87',
      stock: 0,
      unitCost: 89.99,
      status: 'Out of Stock',
      image: '⌨️',
      category: 'Electronics'
    },
    {
      id: 4,
      name: 'USB-C Hub',
      sku: 'UCH-7P-001',
      stock: 85,
      unitCost: 45.00,
      status: 'In Stock',
      image: '🔌',
      category: 'Electronics'
    },
    {
      id: 5,
      name: 'External SSD 1TB',
      sku: 'ESS-1TB-BLK',
      stock: 12,
      unitCost: 129.99,
      status: 'Low Stock',
      image: '💾',
      category: 'Electronics'
    },
    {
      id: 6,
      name: 'Monitor 27-inch 4K',
      sku: 'MON-27-4K',
      stock: 28,
      unitCost: 399.99,
      status: 'In Stock',
      image: '🖥️',
      category: 'Electronics'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'bg-gray-100 text-gray-800'
      case 'Low Stock':
        return 'bg-gray-100 text-gray-800'
      case 'Out of Stock':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const itemsPerPage = 6
  const totalPages = Math.ceil(inventoryItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = inventoryItems.slice(startIndex, endIndex)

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
                placeholder="Search Inventory Items..."
                className="w-full px-4 py-2 pl-10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-white placeholder-gray-300"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>
          
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">👤</span>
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
            <Link href="/dashboard/inventory" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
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
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Inventory Management</h1>

          {/* Filter and Action Bar */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-400">🔍</span>
                  </div>
                </div>
                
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
                
                <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                  Apply Filters
                </button>
              </div>
              
              <div className="flex space-x-3">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <span>+</span>
                  <span>Add New Item</span>
                </button>
                
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2">
                  <span>⬇️</span>
                  <span>Export Data</span>
                </button>
              </div>
            </div>
          </div>

          {/* Current Inventory Overview */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Current Inventory Overview</h2>
              <p className="text-sm text-gray-600">Manage and monitor all your inventory items.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Item Name</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">SKU</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Stock</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Unit Cost</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-lg">
                            {item.image}
                          </div>
                          <span className="font-medium text-gray-900">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-700 font-mono text-sm">{item.sku}</td>
                      <td className="py-3 px-4 text-gray-700">{item.stock}</td>
                      <td className="py-3 px-4 text-gray-700">${item.unitCost.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <button className="text-gray-400 hover:text-blue-600 p-1">
                            ✏️
                          </button>
                          <button className="text-gray-400 hover:text-red-600 p-1">
                            🗑️
                          </button>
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
                Showing {startIndex + 1}-{endIndex} of {inventoryItems.length} items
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

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import apiService from '@/lib/api'

// Suppress React DevTools warning in production
if (process.env.NODE_ENV === 'production') {
  console.log = () => {}
  console.warn = () => {}
}

export default function InventoryManagement() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [newItem, setNewItem] = useState({
    name: '',
    sku: '',
    stock: 0,
    unitCost: 0,
    category: 'equipment',
    description: ''
  })

  // Inventory items loaded from database
  interface InventoryItem {
    id: string | number
    name: string
    sku: string
    stock: number
    unitCost: number
    status: string
    image: JSX.Element
    category: string
  }
  
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])

  // Check authentication on component mount - only after client-side hydration
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return
    
    try {
      console.log('Inventory page mounted - loading data...')
      // Load inventory items directly without auth check for now
      loadInventoryItems()
    } catch (err) {
      console.error('Error during component initialization:', err)
      setError('Failed to initialize component')
    }
  }, [isClient])

  const checkAuthAndLoadData = () => {
    if (!isClient) return
    
    try {
    const token = localStorage.getItem('authToken')
    const userData = localStorage.getItem('userData')
    
    console.log('Auth check - Token:', !!token, 'UserData:', !!userData)
    
    if (!token) {
      console.log('No auth token found, redirecting to login')
      router.push('/auth')
      return
    }

    // Only check userData if we need it for display, don't redirect if missing
    if (!userData) {
      console.log('No user data found, but token exists - continuing with token only')
    }

    // Try to load inventory data
    loadInventoryItems()
    } catch (err) {
      console.error('Error during auth check:', err)
      setError('Authentication check failed')
    }
  }

  const logout = () => {
    if (!isClient) return
    
    try {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userData')
    router.push('/auth')
    } catch (err) {
      console.error('Error during logout:', err)
      setError('Logout failed')
    }
  }

  const getCurrentUser = () => {
    if (!isClient) return null
    
    try {
      const userData = localStorage.getItem('userData')
      return userData ? JSON.parse(userData) : null
    } catch {
      return null
    }
  }

  const loadInventoryItems = async () => {
    if (!isClient) return
    
    try {
      setIsLoading(true)
      console.log('Loading inventory items from database...')
      
      // For now, we'll call the API without token since auth is temporarily disabled in backend
      const response = await fetch('http://localhost:3002/api/inventory')
      const data = await response.json() as any
      
      console.log('API Response:', data)
      
      if (data && data.items) {
        // Transform backend data to match our frontend format
        const transformedItems = data.items.map((item: any) => ({
          id: item._id || item.id,
          name: item.name,
          sku: item.sku,
          stock: item.inventory?.currentStock || item.stock || 0,
          unitCost: item.pricing?.costPrice || item.unitCost || 0,
          status: getItemStatus(item.inventory?.currentStock || item.stock || 0),
          image: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          ),
          category: item.category || 'Other'
        }))
        
        console.log('Transformed items:', transformedItems)
        setInventoryItems(transformedItems)
      } else {
        console.log('No items found in response')
      }
    } catch (error: any) {
      console.error('Failed to load inventory items:', error)
      setError('Failed to load inventory data')
    } finally {
      setIsLoading(false)
    }
  }

  const getItemStatus = (stock: number) => {
    if (stock === 0) return 'Out of Stock'
    if (stock < 20) return 'Low Stock'
    return 'In Stock'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'bg-green-100 text-green-800'
      case 'Low Stock':
        return 'bg-yellow-100 text-yellow-800'
      case 'Out of Stock':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleAddItem = async () => {
    // Prevent multiple submissions
    if (isLoading) {
      console.log('Form submission already in progress, ignoring...');
      return;
    }
    
    // Add comprehensive validation with detailed logging
    console.log('=== VALIDATION DEBUG ===')
    console.log('newItem.name:', newItem.name, 'Type:', typeof newItem.name, 'Length:', newItem.name?.length)
    console.log('newItem.sku:', newItem.sku, 'Type:', typeof newItem.sku, 'Length:', newItem.sku?.length)
    console.log('newItem.stock:', newItem.stock, 'Type:', typeof newItem.stock)
    console.log('newItem.unitCost:', newItem.unitCost, 'Type:', typeof newItem.unitCost)
    console.log('newItem.category:', newItem.category, 'Type:', typeof newItem.category)
    console.log('newItem.description:', newItem.description, 'Type:', typeof newItem.description)
    
    if (!newItem.name || newItem.name.trim() === '') {
      alert('Item name is required')
      return
    }
    
    if (!newItem.sku || newItem.sku.trim() === '') {
      alert('SKU is required')
      return
    }
    
    if (newItem.stock < 0) {
      alert('Stock must be 0 or greater')
      return
    }
    
    if (newItem.unitCost < 0) {
      alert('Unit cost must be 0 or greater')
      return
    }
    
    if (!newItem.category || newItem.category.trim() === '') {
      alert('Category is required')
      return
    }

    console.log('Validation passed, proceeding with API call...')
    setIsLoading(true)

    try {
      const token = localStorage.getItem('authToken')
      console.log('handleAddItem - Token exists:', !!token)
      console.log('Token preview:', token ? token.substring(0, 50) + '...' : 'NO TOKEN')
      
      if (!token) {
        alert('Please log in to add inventory items')
        router.push('/auth')
        return
      }

      // Prepare data for backend API - matching the CreateItemDto structure exactly
      const itemData = {
        sku: newItem.sku.trim(),
        name: newItem.name.trim(),
        description: newItem.description?.trim() || '',
        category: newItem.category,
        unitOfMeasure: 'piece',
        tags: [],
        // Flattened pricing fields as expected by DTO
        costPrice: Number(newItem.unitCost),
        currency: 'USD',
        // Flattened inventory fields as expected by DTO
        currentStock: Number(newItem.stock),
        reorderPoint: 20,
        reorderQuantity: 50,
        stockUnit: 'piece'
      }

      console.log('Sending itemData to API:', JSON.stringify(itemData, null, 2))
      console.log('newItem state:', newItem)

      // Save to database
      const response = await apiService.createInventoryItem(token, itemData) as any
      
      // Create new item for frontend display
      const newInventoryItem = {
        id: response._id || response.id || inventoryItems.length + 1,
        name: newItem.name,
        sku: newItem.sku,
        stock: newItem.stock,
        unitCost: newItem.unitCost,
        status: getItemStatus(newItem.stock),
        image: (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        ),
        category: newItem.category
      }

      // Add to local state
      setInventoryItems(prevItems => [...prevItems, newInventoryItem])
      
      // Reset form and close modal
      setNewItem({
        name: '',
        sku: '',
        stock: 0,
        unitCost: 0,
        category: 'equipment',
        description: ''
      })
      setShowAddModal(false)
      
      // Show success message
      alert('Item added successfully and saved to database!')
    } catch (error: any) {
      console.error('Failed to add item:', error)
      
      // Handle authentication errors
      if (error.message?.includes('Unauthorized') || error.message?.includes('Invalid or expired access token')) {
        alert('Your session has expired. Please log in again.')
        if (isClient) {
          try {
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
          } catch (err) {
            console.error('Error clearing localStorage:', err)
          }
        }
        router.push('/auth')
        return
      }
      
      alert('Failed to add item. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setNewItem(prev => ({
      ...prev,
      [name]: name === 'stock' || name === 'unitCost' ? parseFloat(value) || 0 : value
    }))
  }

  const handleEditItem = (item: InventoryItem) => {
    setSelectedItem(item)
    setNewItem({
      name: item.name,
      sku: item.sku,
      stock: item.stock,
      unitCost: item.unitCost,
      category: item.category,
      description: '' // We'll need to get this from the API if needed
    })
    setShowEditModal(true)
  }

  const handleUpdateItem = async () => {
    if (!selectedItem) return
    
    if (isLoading) {
      console.log('Update already in progress, ignoring...')
      return
    }

    // Validation
    if (!newItem.name || newItem.name.trim() === '') {
      alert('Item name is required')
      return
    }
    
    if (!newItem.sku || newItem.sku.trim() === '') {
      alert('SKU is required')
      return
    }
    
    if (newItem.stock < 0) {
      alert('Stock must be 0 or greater')
      return
    }
    
    if (newItem.unitCost < 0) {
      alert('Unit cost must be 0 or greater')
      return
    }

    setIsLoading(true)

    try {
      // For now, we'll call the API directly without token since auth is disabled
      const updateData = {
        sku: newItem.sku.trim(),
        name: newItem.name.trim(),
        description: newItem.description?.trim() || '',
        category: newItem.category,
        costPrice: Number(newItem.unitCost),
        currentStock: Number(newItem.stock),
      }

      const response = await fetch(`http://localhost:3002/api/inventory/${selectedItem.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData),
      })

      if (!response.ok) {
        throw new Error('Failed to update item')
      }

      const updatedItem = await response.json()

      // Update local state
      setInventoryItems(prevItems => 
        prevItems.map(item => 
          item.id === selectedItem.id 
            ? {
                ...item,
                name: newItem.name,
                sku: newItem.sku,
                stock: newItem.stock,
                unitCost: newItem.unitCost,
                status: getItemStatus(newItem.stock),
                category: newItem.category
              }
            : item
        )
      )

      // Reset form and close modal
      setNewItem({
        name: '',
        sku: '',
        stock: 0,
        unitCost: 0,
        category: 'equipment',
        description: ''
      })
      setSelectedItem(null)
      setShowEditModal(false)
      
      alert('Item updated successfully!')
    } catch (error: any) {
      console.error('Failed to update item:', error)
      alert('Failed to update item. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteItem = async (item: InventoryItem) => {
    if (!confirm(`Are you sure you want to delete "${item.name}"? This action cannot be undone.`)) {
      return
    }

    try {
      // For now, we'll call the API directly without token since auth is disabled
      const response = await fetch(`http://localhost:3002/api/inventory/${item.id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete item')
      }

      // Remove from local state
      setInventoryItems(prevItems => prevItems.filter(i => i.id !== item.id))
      
      alert('Item deleted successfully!')
    } catch (error: any) {
      console.error('Failed to delete item:', error)
      alert('Failed to delete item. Please try again.')
    }
  }

  // Filter items based on search query and category
  const filteredItems = inventoryItems.filter(item => {
    // Search filter - check name and SKU
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Category filter
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    
    return matchesSearch && matchesCategory
  })

  // Pagination
  const itemsPerPage = 6
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredItems.slice(startIndex, endIndex)

  // Reset to page 1 when search or filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, categoryFilter])

  const handleExportData = () => {
    try {
      // Use filtered items for export (respects current search/filter)
      const dataToExport = filteredItems.length > 0 ? filteredItems : inventoryItems

      // Create CSV headers
      const headers = ['Item Name', 'SKU', 'Category', 'Stock', 'Unit Cost', 'Total Value', 'Status']
      
      // Create CSV rows
      const csvRows = [
        headers.join(','), // Header row
        ...dataToExport.map(item => [
          `"${item.name}"`, // Wrap in quotes to handle commas in names
          `"${item.sku}"`,
          `"${item.category}"`,
          item.stock,
          item.unitCost.toFixed(2),
          (item.stock * item.unitCost).toFixed(2),
          `"${item.status}"`
        ].join(','))
      ]

      // Create CSV content
      const csvContent = csvRows.join('\n')
      
      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob)
        link.setAttribute('href', url)
        
        // Generate filename with current date
        const currentDate = new Date().toISOString().split('T')[0]
        const searchSuffix = searchQuery ? `_filtered_${searchQuery}` : ''
        const categorySuffix = categoryFilter !== 'all' ? `_${categoryFilter}` : ''
        link.setAttribute('download', `inventory_data_${currentDate}${searchSuffix}${categorySuffix}.csv`)
        
        link.style.visibility = 'hidden'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        // Show success message
        alert(`Successfully exported ${dataToExport.length} inventory items to CSV!`)
      }
    } catch (error) {
      console.error('Export failed:', error)
      alert('Failed to export data. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Show loading state during hydration */}
      {!isClient && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      )}
      
      {/* Show error state if there's an error */}
      {isClient && error && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="text-red-600 text-xl font-semibold mb-4">Something went wrong</div>
            <div className="text-gray-600 mb-4">{error}</div>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      )}
      
      {/* Main content - only render after client-side hydration and if no errors */}
      {isClient && !error && (
        <>
      {/* Top Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-900 text-xl font-semibold">RevTrack</span>
          </div>
          
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen border-r border-gray-200">
          <div className="p-6">
          </div>
          
          <nav>
            <Link href="/dashboard" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-medium">Vendor Management</span>
            </Link>
            <Link href="/dashboard/users" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span className="font-medium">Supplier Management</span>
            </Link>
            <Link href="/dashboard/inventory" className="flex items-center space-x-3 px-6 py-3 bg-blue-50 text-blue-600 border-r-2 border-blue-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span className="font-medium">Inventory</span>
            </Link>
            <Link href="/dashboard/orders" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-medium">Orders</span>
            </Link>
            <Link href="/dashboard/payments" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <span className="font-medium">Payments</span>
            </Link>
            <Link href="/dashboard/forecasting" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
              <span className="font-medium">Forecasting</span>
            </Link>
            <Link href="/dashboard/settings" className="flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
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
                    className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  <option value="raw_materials">Raw Materials</option>
                  <option value="finished_goods">Finished Goods</option>
                  <option value="work_in_progress">Work in Progress</option>
                  <option value="packaging">Packaging</option>
                  <option value="supplies">Supplies</option>
                  <option value="equipment">Equipment</option>
                  <option value="other">Other</option>
                </select>
                
                <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">
                  Apply Filters
                </button>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* User Info */}
                <div className="text-sm text-gray-600">
                  {getCurrentUser() && (
                    <span>Welcome, {getCurrentUser().firstName || getCurrentUser().email}</span>
                  )}
                </div>
                
                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="px-3 py-1 text-sm text-red-600 hover:text-red-800 transition-colors"
                >
                  Logout
                </button>
                
                {/* Add New Item Button */}
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add New Item</span>
                </button>
                
                <button 
                  onClick={handleExportData}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                  title="Export inventory data to CSV"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Export Data</span>
                </button>
              </div>
            </div>
          </div>

          {/* Current Inventory Overview */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Current Inventory Overview</h2>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Manage and monitor all your inventory items.</p>
                <p className="text-sm text-gray-500">
                  {searchQuery || categoryFilter !== 'all' ? (
                    <>
                      Showing {filteredItems.length} of {inventoryItems.length} items
                      {searchQuery && <span className="ml-1">for "{searchQuery}"</span>}
                      {categoryFilter !== 'all' && <span className="ml-1">in {categoryFilter.replace('_', ' ')}</span>}
                    </>
                  ) : (
                    `${inventoryItems.length} items total`
                  )}
                </p>
              </div>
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
                  {currentItems.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <svg className="w-12 h-12 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
                          <p className="text-gray-500 mb-4">
                            {searchQuery ? (
                              <>No items match your search for "{searchQuery}"</>
                            ) : categoryFilter !== 'all' ? (
                              <>No items found in the {categoryFilter.replace('_', ' ')} category</>
                            ) : (
                              <>No inventory items available</>
                            )}
                          </p>
                          {(searchQuery || categoryFilter !== 'all') && (
                            <button
                              onClick={() => {
                                setSearchQuery('')
                                setCategoryFilter('all')
                              }}
                              className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                              Clear filters
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    currentItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-blue-600">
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
                          <button 
                            onClick={() => handleEditItem(item)}
                            className="text-gray-400 hover:text-blue-600 p-1 transition-colors"
                            title="Edit item"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => handleDeleteItem(item)}
                            className="text-gray-400 hover:text-red-600 p-1 transition-colors"
                            title="Delete item"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            {filteredItems.length > 0 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredItems.length)} of {filteredItems.length} items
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
            )}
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
            <Link href="#" className="text-gray-400 hover:text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.047 1.024.06 1.378.06 3.808 0 2.43-.013 2.784-.06 3.808-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.047-1.378.06-3.808.06-2.43 0-2.784-.013-3.808-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.378-.06-3.808 0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 6.28c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.468c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>
      </footer>

      {/* Add New Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Inventory Item</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={(e) => { 
              e.preventDefault(); 
              console.log('Form submitted, calling handleAddItem...');
              console.log('Current newItem state:', newItem);
              
              // Check if required fields are filled
              if (!newItem.name || !newItem.sku) {
                alert('Please fill in the required fields (Name and SKU)');
                return;
              }
              
              // Additional validation
              if (newItem.name.trim() === '' || newItem.sku.trim() === '') {
                alert('Name and SKU cannot be empty');
                return;
              }
              
              console.log('Form validation passed, proceeding with submission...');
              handleAddItem(); 
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newItem.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter item name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SKU *
                  </label>
                  <input
                    type="text"
                    name="sku"
                    value={newItem.sku}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter SKU"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    name="category"
                    value={newItem.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="raw_materials">Raw Materials</option>
                    <option value="finished_goods">Finished Goods</option>
                    <option value="work_in_progress">Work in Progress</option>
                    <option value="packaging">Packaging</option>
                    <option value="supplies">Supplies</option>
                    <option value="equipment">Equipment</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Initial Stock *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={newItem.stock}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Unit Cost *
                  </label>
                  <input
                    type="number"
                    name="unitCost"
                    value={newItem.unitCost}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={newItem.description}
                    onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter item description (optional)"
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Adding...' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
          )}

      {/* Edit Item Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Edit Inventory Item</h3>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setSelectedItem(null)
                  setNewItem({
                    name: '',
                    sku: '',
                    stock: 0,
                    unitCost: 0,
                    category: 'equipment',
                    description: ''
                  })
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={(e) => { 
              e.preventDefault(); 
              console.log('Edit form submitted, calling handleUpdateItem...');
              console.log('Current newItem state:', newItem);
              
              // Check if required fields are filled
              if (!newItem.name || !newItem.sku) {
                alert('Please fill in the required fields (Name and SKU)');
                return;
              }
              
              // Additional validation
              if (newItem.name.trim() === '' || newItem.sku.trim() === '') {
                alert('Name and SKU cannot be empty');
                return;
              }
              
              console.log('Edit form validation passed, proceeding with update...');
              handleUpdateItem(); 
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={newItem.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter item name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SKU *
                  </label>
                  <input
                    type="text"
                    name="sku"
                    value={newItem.sku}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter SKU"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select
                    name="category"
                    value={newItem.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="raw_materials">Raw Materials</option>
                    <option value="finished_goods">Finished Goods</option>
                    <option value="work_in_progress">Work in Progress</option>
                    <option value="packaging">Packaging</option>
                    <option value="supplies">Supplies</option>
                    <option value="equipment">Equipment</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stock *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={newItem.stock}
                    onChange={handleInputChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Unit Cost *
                  </label>
                  <input
                    type="number"
                    name="unitCost"
                    value={newItem.unitCost}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={newItem.description}
                    onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter item description (optional)"
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false)
                    setSelectedItem(null)
                    setNewItem({
                      name: '',
                      sku: '',
                      stock: 0,
                      unitCost: 0,
                      category: 'equipment',
                      description: ''
                    })
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Updating...' : 'Update Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { forecastingApi, inventoryApi, type ForecastData, type CreateForecastDto, type InventoryItem } from '@/lib/api'
import { getUserFromStorage } from '@/lib/auth-utils'
import { DashboardLayout } from '@/components/ui/DashboardLayout'


// Create Forecast Modal Component
function CreateForecastModal({ isOpen, onClose, onSuccess }: { 
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [formData, setFormData] = useState<CreateForecastDto>({
    type: 'demand',
    forecastModel: 'arima',
    forecastPeriod: 30,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    confidenceLevel: 95,
    parameters: {
      seasonality: true,
      trend: true,
      holidays: false
    }
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([])

  useEffect(() => {
    if (isOpen) {
      loadInventoryItems()
    }
  }, [isOpen])

  const loadInventoryItems = async () => {
    try {
      const response = await inventoryApi.getAll()
      if (response.data) {
        setInventoryItems(response.data.items || [])
      }
    } catch (error) {
      console.error('Error loading inventory items:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await forecastingApi.create(formData)
      if (response.data) {
        onSuccess()
        onClose()
        alert('Forecast created successfully!')
      } else if (response.error) {
        alert(`Error: ${response.error}`)
      }
    } catch (error) {
      console.error('Error creating forecast:', error)
      alert('Failed to create forecast. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          <form onSubmit={handleSubmit}>
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Create New Forecast</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Forecast Type *</label>
                    <select
                      required
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="demand">Demand Forecast</option>
                      <option value="cost">Cost Forecast</option>
                      <option value="inventory">Inventory Forecast</option>
                      <option value="supply">Supply Forecast</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ML Model *</label>
                    <select
                      required
                      value={formData.forecastModel}
                      onChange={(e) => setFormData({...formData, forecastModel: e.target.value as any})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="arima">ARIMA</option>
                      <option value="prophet">Prophet</option>
                      <option value="linear_regression">Linear Regression</option>
                      <option value="neural_network">Neural Network</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Forecast Period (days) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="365"
                      value={formData.forecastPeriod}
                      onChange={(e) => setFormData({...formData, forecastPeriod: parseInt(e.target.value) || 30})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confidence Level (%)</label>
                    <select
                      value={formData.confidenceLevel}
                      onChange={(e) => setFormData({...formData, confidenceLevel: parseInt(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="90">90%</option>
                      <option value="95">95%</option>
                      <option value="99">99%</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {(formData.type === 'demand' || formData.type === 'inventory') && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specific Item (Optional)</label>
                    <select
                      value={formData.itemId || ''}
                      onChange={(e) => setFormData({...formData, itemId: e.target.value || undefined})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Items</option>
                      {inventoryItems.map(item => (
                        <option key={item._id} value={item._id}>{item.name} ({item.sku})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Advanced Parameters</label>
                  <div className="grid grid-cols-3 gap-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.parameters?.seasonality || false}
                        onChange={(e) => setFormData({
                          ...formData,
                          parameters: {...formData.parameters, seasonality: e.target.checked}
                        })}
                        className="mr-2"
                      />
                      <span className="text-sm">Seasonality</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.parameters?.trend || false}
                        onChange={(e) => setFormData({
                          ...formData,
                          parameters: {...formData.parameters, trend: e.target.checked}
                        })}
                        className="mr-2"
                      />
                      <span className="text-sm">Trend Analysis</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.parameters?.holidays || false}
                        onChange={(e) => setFormData({
                          ...formData,
                          parameters: {...formData.parameters, holidays: e.target.checked}
                        })}
                        className="mr-2"
                      />
                      <span className="text-sm">Holiday Effects</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : 'Generate Forecast'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// View Forecast Modal Component
function ViewForecastModal({ isOpen, onClose, forecast }: { 
  isOpen: boolean;
  onClose: () => void;
  forecast: ForecastData | null;
}) {
  if (!isOpen || !forecast) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="w-full">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Forecast Details - {forecast.forecastId}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Type</label>
                  <p className="text-sm text-gray-900 capitalize">{forecast.type}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    forecast.status === 'completed' ? 'bg-green-100 text-green-800' :
                    forecast.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {forecast.status.charAt(0).toUpperCase() + forecast.status.slice(1)}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Forecast Date</label>
                  <p className="text-sm text-gray-900">{new Date(forecast.forecastDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Valid Period</label>
                  <p className="text-sm text-gray-900">
                    {new Date(forecast.validFrom).toLocaleDateString()} - {new Date(forecast.validTo).toLocaleDateString()}
                  </p>
                </div>
                {forecast.itemName && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Item</label>
                    <p className="text-sm text-gray-900">{forecast.itemName}</p>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Average Predicted Value</label>
                  <p className="text-lg font-medium text-gray-900">${forecast.averagePredictedValue?.toFixed(2) || 'N/A'}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="mb-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Forecast Metrics</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Accuracy</p>
                    <p className="text-lg font-semibold text-gray-900">{(forecast.metrics?.accuracy * 100)?.toFixed(1) || 'N/A'}%</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">MAPE</p>
                    <p className="text-lg font-semibold text-gray-900">{forecast.metrics?.mape?.toFixed(2) || 'N/A'}%</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">RMSE</p>
                    <p className="text-lg font-semibold text-gray-900">{forecast.metrics?.rmse?.toFixed(2) || 'N/A'}</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className="text-lg font-semibold text-gray-900">{(forecast.metrics?.confidence * 100)?.toFixed(1) || 'N/A'}%</p>
                  </div>
                </div>
              </div>

              {/* Forecast Periods */}
              {forecast.periods && forecast.periods.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Forecast Periods</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Predicted Value</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Confidence</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Range</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {forecast.periods.slice(0, 10).map((period, index) => (
                          <tr key={index}>
                            <td className="px-4 py-2 text-sm text-gray-900">{period.period}</td>
                            <td className="px-4 py-2 text-sm text-gray-900">${period.predictedValue?.toFixed(2)}</td>
                            <td className="px-4 py-2 text-sm text-gray-900">{(period.confidence * 100)?.toFixed(1)}%</td>
                            <td className="px-4 py-2 text-sm text-gray-900">
                              ${period.lowerBound?.toFixed(2)} - ${period.upperBound?.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {forecast.periods.length > 10 && (
                      <p className="text-sm text-gray-500 mt-2">Showing first 10 of {forecast.periods.length} periods</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              onClick={onClose}
              className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-auto sm:text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VendorForecasting() {
  const [timeRange, setTimeRange] = useState('3months')
  const [forecasts, setForecasts] = useState<ForecastData[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedForecast, setSelectedForecast] = useState<ForecastData | null>(null)
  const [stats, setStats] = useState({
    totalForecasts: 0,
    completedForecasts: 0,
    pendingForecasts: 0,
    averageAccuracy: 0
  })



  // Load forecasts data
  const loadForecasts = async () => {
    try {
      setLoading(true)
      
      // Get current vendor's ID
      const currentUser = getUserFromStorage()
      const vendorId = currentUser?.vendorProfile || currentUser?.id
      
      if (!vendorId) {
        console.warn('No vendor ID found for current user')
        setLoading(false)
        return
      }
      
      const response = await forecastingApi.getByVendor(vendorId)
      if (response.data) {
        setForecasts(response.data || [])
        
        // Calculate stats
        const forecastsList = response.data || []
        const totalForecasts = forecastsList.length
        const completedForecasts = forecastsList.filter(f => f.status === 'completed').length
        const pendingForecasts = forecastsList.filter(f => f.status === 'pending').length
        const accuracySum = forecastsList
          .filter(f => f.metrics?.accuracy)
          .reduce((sum, f) => sum + (f.metrics?.accuracy || 0), 0)
        const averageAccuracy = forecastsList.length > 0 ? accuracySum / forecastsList.length : 0
        
        setStats({ totalForecasts, completedForecasts, pendingForecasts, averageAccuracy })
      }
    } catch (error) {
      console.error('Error loading forecasts:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadForecasts()
  }, [])

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'demand':
        return 'bg-blue-100 text-blue-800'
      case 'cost':
        return 'bg-purple-100 text-purple-800'
      case 'inventory':
        return 'bg-green-100 text-green-800'
      case 'supply':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleViewForecast = (forecast: ForecastData) => {
    setSelectedForecast(forecast)
    setIsViewModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header at the very top */}
      <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex">
        {/* Sidebar */}
        <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

        {/* Main Content */}
        <main className="dashboard-content pt-16">
          <div className="px-4 sm:px-6 lg:px-8 pt-4 pb-8">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Forecasting & Analytics</h1>
              <div className="flex items-center space-x-4">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                >
                  <option value="1month">Last Month</option>
                  <option value="3months">Last 3 Months</option>
                  <option value="6months">Last 6 Months</option>
                  <option value="12months">Last Year</option>
                </select>
                <button 
                  onClick={() => setIsCreateModalOpen(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Generate Forecast</span>
                </button>
              </div>
            </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Forecasts</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalForecasts}</p>
                  <p className="text-sm text-blue-600">All forecasts</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.completedForecasts}</p>
                  <p className="text-sm text-green-600">Ready forecasts</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.pendingForecasts}</p>
                  <p className="text-sm text-yellow-600">{stats.pendingForecasts > 0 ? 'In progress' : 'All done'}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Accuracy</p>
                  <p className="text-3xl font-bold text-gray-900">{(stats.averageAccuracy * 100).toFixed(1)}%</p>
                  <p className="text-sm text-purple-600">Forecast quality</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Forecasts Table */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Forecasts</h3>
              <p className="text-sm text-gray-600">
                {loading ? 'Loading...' : `Showing ${forecasts.length} forecasts`}
              </p>
            </div>
            
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="mt-2 text-gray-600">Loading forecasts...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Forecast ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Item</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Accuracy</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {forecasts.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-gray-500">
                          No forecasts found. Generate your first forecast!
                        </td>
                      </tr>
                    ) : (
                      forecasts.map((forecast) => (
                        <tr key={forecast._id} className="border-b border-gray-100 last:border-b-0">
                          <td className="py-3 px-4 font-medium text-gray-900">{forecast.forecastId}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(forecast.type)}`}>
                              {forecast.type.charAt(0).toUpperCase() + forecast.type.slice(1)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700">{forecast.itemName || 'All Items'}</td>
                          <td className="py-3 px-4 text-gray-700">{new Date(forecast.forecastDate).toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(forecast.status)}`}>
                              {forecast.status.charAt(0).toUpperCase() + forecast.status.slice(1)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700">
                            {forecast.metrics?.accuracy ? `${(forecast.metrics.accuracy * 100).toFixed(1)}%` : 'N/A'}
                          </td>
                          <td className="py-3 px-4">
                            <button 
                              onClick={() => handleViewForecast(forecast)}
                              className="text-blue-600 hover:text-blue-800 text-sm"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Create Forecast Modal */}
      <CreateForecastModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onSuccess={loadForecasts}
      />

      {/* View Forecast Modal */}
      <ViewForecastModal 
        isOpen={isViewModalOpen} 
        onClose={() => setIsViewModalOpen(false)} 
        forecast={selectedForecast}
      />
    </div>
  )
}

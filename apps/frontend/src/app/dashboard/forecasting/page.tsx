'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/ui/DashboardLayout'
// // import { inventoryApi } from '@/lib/api'
import { ForecastChart, SimpleBarChart } from '@/components/ui/ForecastChart'

interface ForecastStats {
  totalForecasts: number
  completedForecasts: number
  pendingForecasts: number
  failedForecasts: number
  avgConfidenceLevel: number
  avgProcessingTime: number
}

interface InventoryData {
  items: Array<{
    _id: string
    name: string
    sku: string
    category: string
    pricing: { costPrice: number; currency: string }
    inventory: { currentStock: number }
    totalValue: number
  }>
  total: number
}

interface User {
  id: string
  tenantId: string
  email: string
  role: string
}

interface ForecastData {
  id: string
  itemId: string
  itemName: string
  method: string
  accuracy: number
  forecastPeriod: string
  createdAt: string
  status: string
  predictions: Array<{
    date: string
    value: number
    confidence_lower?: number
    confidence_upper?: number
  }>
  historical: Array<{
    date: string
    value: number
  }>
  kpis: {
    totalPredictedDemand: number
    forecastAccuracy: number
    costOptimization: number
    trendDirection: 'up' | 'down' | 'stable'
    seasonalityDetected: boolean
  }
}

interface ChartDataPoint {
  date: string
  historical?: number
  predicted: number
  confidence_lower: number
  confidence_upper: number
  type: 'historical' | 'predicted'
}

export default function ForecastingPage() {
  const [inventoryData, setInventoryData] = useState<InventoryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedItem, setSelectedItem] = useState<string>('')
  const [selectedMethod, setSelectedMethod] = useState<string>('prophet')
  const [generatingForecast, setGeneratingForecast] = useState(false)
  const [forecastError, setForecastError] = useState<string | null>(null)
  const [forecasts, setForecasts] = useState<ForecastData[]>([])
  const [selectedForecast, setSelectedForecast] = useState<ForecastData | null>(null)
  const [forecastStats, setForecastStats] = useState<ForecastStats | null>(null)
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])

  useEffect(() => {
    loadInventoryData()
    loadForecastStats()
  }, [])

  const loadInventoryData = async () => {
    try {
      // Mock inventory data for demonstration
      const mockInventoryData = {
        items: [
          {
            _id: '1',
            name: 'Premium Coffee Beans',
            sku: 'COF-001',
            category: 'Beverages',
            pricing: { costPrice: 12.50, currency: 'USD' },
            inventory: { currentStock: 150 },
            totalValue: 1875
          },
          {
            _id: '2',
            name: 'Organic Tea Leaves',
            sku: 'TEA-001',
            category: 'Beverages',
            pricing: { costPrice: 8.75, currency: 'USD' },
            inventory: { currentStock: 200 },
            totalValue: 1750
          },
          {
            _id: '3',
            name: 'Artisan Pastries',
            sku: 'PAS-001',
            category: 'Food',
            pricing: { costPrice: 3.25, currency: 'USD' },
            inventory: { currentStock: 75 },
            totalValue: 243.75
          },
          {
            _id: '4',
            name: 'Sandwich Wraps',
            sku: 'SAN-001',
            category: 'Food',
            pricing: { costPrice: 4.50, currency: 'USD' },
            inventory: { currentStock: 120 },
            totalValue: 540
          },
          {
            _id: '5',
            name: 'Fresh Salads',
            sku: 'SAL-001',
            category: 'Food',
            pricing: { costPrice: 6.25, currency: 'USD' },
            inventory: { currentStock: 85 },
            totalValue: 531.25
          }
        ],
        total: 5
      }
      setInventoryData(mockInventoryData)
    } catch (error) {
      console.error('Error loading inventory data:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadForecastStats = async () => {
    // Mock forecast stats
    setForecastStats({
      totalForecasts: 47,
      completedForecasts: 42,
      pendingForecasts: 3,
      failedForecasts: 2,
      avgConfidenceLevel: 87.5,
      avgProcessingTime: 2.3
    })
  }

  const generateHistoricalData = (days: number = 30) => {
    const historical = []
    const baseValue = 50 + Math.random() * 50
    
    for (let i = days; i > 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      
      // Add some seasonal and trend patterns
      const seasonalFactor = 1 + 0.3 * Math.sin(i * 2 * Math.PI / 7) // Weekly pattern
      const trendFactor = 1 + (days - i) * 0.01 // Slight upward trend
      const noise = 0.8 + Math.random() * 0.4 // Random noise
      
      const value = Math.floor(baseValue * seasonalFactor * trendFactor * noise)
      
      historical.push({
        date: date.toISOString().split('T')[0],
        value: Math.max(10, value) // Ensure minimum value
      })
    }
    
    return historical
  }

  const generateForecastData = (method: string, historicalData: any[]) => {
    const predictions = []
    const lastHistoricalValue = historicalData[historicalData.length - 1]?.value || 50
    
    // Different forecast patterns based on method
    let methodMultiplier = 1
    let volatility = 0.2
    let trend = 0.02
    
    switch (method) {
      case 'prophet':
        methodMultiplier = 1.1
        volatility = 0.15
        trend = 0.03
        break
      case 'aws-forecast':
        methodMultiplier = 0.95
        volatility = 0.1
        trend = 0.01
        break
      case 'hybrid':
        methodMultiplier = 1.05
        volatility = 0.12
        trend = 0.02
        break
      case 'auto-select':
        methodMultiplier = 1.08
        volatility = 0.18
        trend = 0.025
        break
    }

    for (let i = 1; i <= 30; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      
      const trendFactor = 1 + trend * i
      const seasonalFactor = 1 + 0.2 * Math.sin(i * 2 * Math.PI / 7)
      const noise = 1 + (Math.random() - 0.5) * volatility
      
      const baseValue = lastHistoricalValue * methodMultiplier * trendFactor * seasonalFactor * noise
      const value = Math.floor(Math.max(10, baseValue))
      
      predictions.push({
        date: date.toISOString().split('T')[0],
        value,
        confidence_lower: Math.floor(value * 0.8),
        confidence_upper: Math.floor(value * 1.2)
      })
    }
    
    return predictions
  }

  const generateForecast = async () => {
    if (!selectedItem) {
      setForecastError('Please select an inventory item')
      return
    }

    try {
      setGeneratingForecast(true)
      setForecastError(null)

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Generate historical data
      const historical = generateHistoricalData(30)
      
      // Generate predictions based on method
      const predictions = generateForecastData(selectedMethod, historical)
      
      // Calculate KPIs
      const totalPredictedDemand = predictions.reduce((sum, p) => sum + p.value, 0)
      const avgHistorical = historical.reduce((sum, h) => sum + h.value, 0) / historical.length
      const avgPredicted = predictions.reduce((sum, p) => sum + p.value, 0) / predictions.length
      const trendDirection = avgPredicted > avgHistorical * 1.05 ? 'up' : 
                            avgPredicted < avgHistorical * 0.95 ? 'down' : 'stable'

      const mockForecast: ForecastData = {
        id: Date.now().toString(),
        itemId: selectedItem,
        itemName: inventoryData?.items.find(item => item._id === selectedItem)?.name || 'Unknown Item',
        method: selectedMethod,
        accuracy: 85 + Math.random() * 10,
        forecastPeriod: '30 days',
        createdAt: new Date().toISOString(),
        status: 'completed',
        predictions,
        historical,
        kpis: {
          totalPredictedDemand,
          forecastAccuracy: 85 + Math.random() * 10,
          costOptimization: 15 + Math.random() * 20,
          trendDirection,
          seasonalityDetected: Math.random() > 0.3
        }
      }

      // Create chart data combining historical and predicted
      const combinedChartData: ChartDataPoint[] = [
        ...historical.map(h => ({
          date: h.date,
          historical: h.value,
          predicted: 0,
          confidence_lower: 0,
          confidence_upper: 0,
          type: 'historical' as const
        })),
        ...predictions.map(p => ({
          date: p.date,
          predicted: p.value,
          confidence_lower: p.confidence_lower || 0,
          confidence_upper: p.confidence_upper || 0,
          type: 'predicted' as const
        }))
      ]

      setChartData(combinedChartData)
      setForecasts(prev => [mockForecast, ...prev])
      setSelectedForecast(mockForecast)

    } catch (error) {
      console.error('Error generating forecast:', error)
      setForecastError('Failed to generate forecast. Please try again.')
    } finally {
      setGeneratingForecast(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout title="Forecasting" description="Loading forecasting dashboard...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading forecasting dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="AI-Powered Forecasting" description="Generate intelligent predictions for demand, inventory, and business planning">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">AI-Powered Forecasting</h1>
              <p className="text-blue-100">Generate intelligent predictions for demand, inventory, and business planning</p>
              <div className="flex flex-wrap items-center mt-4 gap-2 text-sm">
                <span className="bg-blue-500 bg-opacity-50 px-3 py-1 rounded-full">📊 Real-time Analysis</span>
                <span className="bg-blue-500 bg-opacity-50 px-3 py-1 rounded-full">🤖 ML-Powered</span>
                <span className="bg-blue-500 bg-opacity-50 px-3 py-1 rounded-full">📈 30-Day Forecasts</span>
              </div>
            </div>
            <div className="hidden lg:block flex-shrink-0">
              <div className="w-24 h-24 bg-blue-500 bg-opacity-30 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3v18h18V3H3zm16 16H5V5h14v14z"/>
                  <path d="M7 12l2 2 4-4 4 4"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards - Enhanced with selectedForecast data */}
        {selectedForecast && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Total Predicted Demand</h3>
                  <p className="text-3xl font-bold text-blue-600 mt-2">{selectedForecast.kpis.totalPredictedDemand.toLocaleString()}</p>
                  <p className="text-sm text-gray-400 mt-1">Next 30 days</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">📈</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Forecast Accuracy</h3>
                  <p className="text-3xl font-bold text-green-600 mt-2">{selectedForecast.kpis.forecastAccuracy.toFixed(1)}%</p>
                  <p className="text-sm text-gray-400 mt-1">{selectedForecast.method} method</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Cost Optimization</h3>
                  <p className="text-3xl font-bold text-purple-600 mt-2">{selectedForecast.kpis.costOptimization.toFixed(1)}%</p>
                  <p className="text-sm text-gray-400 mt-1">Potential savings</p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Trend Direction</h3>
                  <p className={`text-3xl font-bold mt-2 ${
                    selectedForecast.kpis.trendDirection === 'up' ? 'text-green-600' :
                    selectedForecast.kpis.trendDirection === 'down' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {selectedForecast.kpis.trendDirection === 'up' ? '↗️' :
                     selectedForecast.kpis.trendDirection === 'down' ? '↘️' : '➡️'}
                  </p>
                  <p className="text-sm text-gray-400 mt-1 capitalize">{selectedForecast.kpis.trendDirection}</p>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Forecast Generation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Generate New Forecast</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Inventory Item</label>
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose an item to forecast...</option>
                {inventoryData?.items.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.name} ({item.sku}) - Current Stock: {item.inventory.currentStock}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Forecasting Method</label>
              <select
                value={selectedMethod}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="prophet">Prophet (Facebook)</option>
                <option value="aws-forecast">AWS Forecast</option>
                <option value="hybrid">Hybrid Model</option>
                <option value="auto-select">Auto-Select Best</option>
              </select>
            </div>
          </div>

          {forecastError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{forecastError}</p>
            </div>
          )}

          <button
            onClick={generateForecast}
            disabled={generatingForecast || !selectedItem}
            className={`w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              generatingForecast || !selectedItem
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
            }`}
          >
            {generatingForecast ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating Forecast...
              </span>
            ) : (
              'Generate Forecast'
            )}
          </button>
        </div>

        {/* Chart Visualization */}
        {selectedForecast && chartData.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Forecast Visualization</h2>
                <p className="text-gray-600 mt-1">Historical vs Predicted Demand for {selectedForecast.itemName}</p>
              </div>
              <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                  selectedForecast.method === 'prophet' ? 'bg-blue-100 text-blue-800' :
                  selectedForecast.method === 'aws-forecast' ? 'bg-orange-100 text-orange-800' :
                  selectedForecast.method === 'hybrid' ? 'bg-purple-100 text-purple-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {selectedForecast.method.toUpperCase()} Method
                </span>
              </div>
            </div>

            <div className="mb-6">
              <ForecastChart data={chartData} width={800} height={400} />
            </div>

            {/* Chart insights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <span className="text-blue-600">📈</span>
                  <span className="font-medium text-blue-900">Trend Analysis</span>
                </div>
                <p className="text-sm text-blue-700 mt-2">
                  {selectedForecast.kpis.trendDirection === 'up' 
                    ? 'Demand is trending upward with positive growth trajectory' 
                    : selectedForecast.kpis.trendDirection === 'down'
                    ? 'Demand is trending downward, consider inventory optimization'
                    : 'Demand is stable with minimal fluctuation'
                  }
                </p>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <span className="text-green-600">🔄</span>
                  <span className="font-medium text-green-900">Seasonality</span>
                </div>
                <p className="text-sm text-green-700 mt-2">
                  {selectedForecast.kpis.seasonalityDetected 
                    ? 'Weekly seasonal patterns detected in demand data' 
                    : 'No clear seasonal patterns found in current data'
                  }
                </p>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <span className="text-purple-600">🎯</span>
                  <span className="font-medium text-purple-900">Model Confidence</span>
                </div>
                <p className="text-sm text-purple-700 mt-2">
                  {selectedForecast.accuracy > 90 
                    ? 'Very high confidence - reliable predictions' 
                    : selectedForecast.accuracy > 80
                    ? 'High confidence - good prediction reliability'
                    : 'Moderate confidence - consider additional data'
                  }
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Method Comparison */}
        {forecasts.length > 1 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Method Performance Comparison</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Accuracy by Method</h3>
                <SimpleBarChart
                  data={[
                    { name: 'Prophet', value: 88, color: '#3b82f6' },
                    { name: 'AWS', value: 92, color: '#f59e0b' },
                    { name: 'Hybrid', value: 90, color: '#8b5cf6' },
                    { name: 'Auto', value: 89, color: '#10b981' }
                  ]}
                  width={400}
                  height={200}
                />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Processing Time (seconds)</h3>
                <SimpleBarChart
                  data={[
                    { name: 'Prophet', value: 2.1, color: '#3b82f6' },
                    { name: 'AWS', value: 3.2, color: '#f59e0b' },
                    { name: 'Hybrid', value: 2.8, color: '#8b5cf6' },
                    { name: 'Auto', value: 2.5, color: '#10b981' }
                  ]}
                  width={400}
                  height={200}
                />
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        {forecastStats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Total Forecasts</h3>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{forecastStats.totalForecasts}</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Completed</h3>
                  <p className="text-3xl font-bold text-green-600 mt-2">{forecastStats.completedForecasts}</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">✅</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Avg Confidence</h3>
                  <p className="text-3xl font-bold text-purple-600 mt-2">{forecastStats.avgConfidenceLevel}%</p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Avg Processing</h3>
                  <p className="text-3xl font-bold text-orange-600 mt-2">{forecastStats.avgProcessingTime}s</p>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Forecasts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Forecasts</h2>
          {forecasts.length > 0 ? (
            <div className="space-y-4">
              {forecasts.slice(0, 5).map((forecast) => (
                <div key={forecast.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{forecast.itemName}</h3>
                    <p className="text-sm text-gray-500">Method: {forecast.method} • Accuracy: {forecast.accuracy.toFixed(1)}%</p>
                    <p className="text-xs text-gray-400">Generated: {new Date(forecast.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      forecast.status === 'completed' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {forecast.status}
                    </span>
                    <button 
                      onClick={() => {
                        setSelectedForecast(forecast)
                        // Regenerate chart data for this forecast
                        const combinedChartData: ChartDataPoint[] = [
                          ...forecast.historical.map(h => ({
                            date: h.date,
                            historical: h.value,
                            predicted: 0,
                            confidence_lower: 0,
                            confidence_upper: 0,
                            type: 'historical' as const
                          })),
                          ...forecast.predictions.map(p => ({
                            date: p.date,
                            predicted: p.value,
                            confidence_lower: p.confidence_lower || 0,
                            confidence_upper: p.confidence_upper || 0,
                            type: 'predicted' as const
                          }))
                        ]
                        setChartData(combinedChartData)
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                    >
                      View Chart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No forecasts yet</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by generating your first forecast above!</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

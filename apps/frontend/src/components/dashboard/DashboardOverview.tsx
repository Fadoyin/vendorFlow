'use client'

import React, { useEffect, useState } from 'react'
import { useQuery } from 'react-query'
import { useDashboardStore } from '@/store'
import apiService from '@/lib/api'
import { DashboardStats, KPIReport } from '@/types'
import { StatCard } from './StatCard'
import { DashboardChart } from './DashboardChart'
import { KPICards } from './KPICards'
import { RecentActivity } from './RecentActivity'

export function DashboardOverview() {
  const { stats, setStats, setLoading, setError } = useDashboardStore()
  const [dateRange, setDateRange] = useState('30d')

  const { data: dashboardStats, isLoading: statsLoading } = useQuery(
    ['dashboard-stats', dateRange],
    () => apiService.getDashboardStats(undefined, undefined, undefined),
    {
      onSuccess: (data: DashboardStats) => {
        setStats(data)
      },
      onError: (error: any) => {
        setError(error.message)
      },
      refetchInterval: 300000, // Refetch every 5 minutes
    }
  )

  const { data: kpiData, isLoading: kpiLoading } = useQuery<KPIReport>(
    ['kpi-report'],
    () => apiService.getKPIReport(),
    {
      refetchInterval: 600000, // Refetch every 10 minutes
    }
  )

  const { data: trendsData, isLoading: trendsLoading } = useQuery<any>(
    ['trends', dateRange],
    () => apiService.getTrends(undefined, dateRange),
    {
      refetchInterval: 300000, // Refetch every 5 minutes
    }
  )

  useEffect(() => {
    setLoading(statsLoading)
  }, [statsLoading, setLoading])

  if (statsLoading) {
    return (
      <div className="animate-pulse">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-700">
          Overview of your vendor management platform
        </p>
      </div>

      {/* Date Range Selector */}
      <div className="flex items-center space-x-4">
        <label htmlFor="date-range" className="text-sm font-medium text-gray-700">
          Time Period:
        </label>
        <select
          id="date-range"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* KPI Cards */}
      {kpiData && <KPICards data={kpiData} />}

      {/* Stat Cards */}
      {stats && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={stats.summary.totalOrders}
            change={kpiData?.orders?.change || 0}
            icon="📦"
            color="blue"
          />
          <StatCard
            title="Total Revenue"
            value={`$${stats.summary.totalRevenue?.toLocaleString() || '0'}`}
            change={kpiData?.revenue?.change || 0}
            icon="💰"
            color="green"
          />
          <StatCard
            title="Active Suppliers"
            value={stats.summary.totalSuppliers}
            change={kpiData?.suppliers?.change || 0}
            icon="🏢"
            color="purple"
          />
          <StatCard
            title="Forecasts Generated"
            value={stats.summary.totalForecasts}
            change={kpiData?.forecasts?.change || 0}
            icon="🔮"
            color="orange"
          />
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Trend Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Orders Trend</h3>
          {trendsData && (
            <DashboardChart
              data={trendsData.orders.daily}
              type="line"
              xKey="_id"
              yKey="count"
              color="#3B82F6"
              height={300}
            />
          )}
        </div>

        {/* Revenue Trend Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Trend</h3>
          {trendsData && (
            <DashboardChart
              data={trendsData.payments.daily}
              type="area"
              xKey="_id"
              yKey="totalAmount"
              color="#10B981"
              height={300}
            />
          )}
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Status Distribution */}
        {stats && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Order Status</h3>
            <DashboardChart
              data={Object.entries(stats.orders.statusBreakdown).map(([status, count]) => ({
                status,
                count,
              }))}
              type="pie"
              xKey="status"
              yKey="count"
              height={250}
            />
          </div>
        )}

        {/* Supplier Categories */}
        {stats && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Supplier Categories</h3>
            <DashboardChart
              data={Object.entries(stats.suppliers.suppliersByCategory).map(([category, count]) => ({
                category,
                count,
              }))}
              type="bar"
              xKey="category"
              yKey="count"
              height={250}
            />
          </div>
        )}

        {/* Forecast Types */}
        {stats && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Forecast Types</h3>
            <DashboardChart
              data={Object.entries(stats.forecasts.forecastsByType).map(([type, count]) => ({
                type,
                count,
              }))}
              type="doughnut"
              xKey="type"
              yKey="count"
              height={250}
            />
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  )
}

'use client';

import { useState, useEffect } from 'react';
import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { VendorPerformanceChart } from '@/components/dashboard/VendorPerformanceChart';
import { InventoryOverview } from '@/components/dashboard/InventoryOverview';
import { ForecastSummary } from '@/components/dashboard/ForecastSummary';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    // Simulate loading dashboard data
    const loadDashboardData = async () => {
      try {
        // In a real app, this would fetch from your API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data for demonstration
        const mockData = {
          stats: {
            totalVendors: 45,
            activeVendors: 38,
            totalItems: 1200,
            lowStockItems: 23,
            totalPurchaseOrders: 156,
            pendingApprovals: 8,
            totalSpend: 1250000,
            monthlyGrowth: 12.5,
          },
          recentActivity: [
            {
              id: 1,
              type: 'purchase_order',
              message: 'New PO #PO-2024-001 created for Vendor ABC Corp',
              timestamp: new Date().toISOString(),
              status: 'pending',
            },
            {
              id: 2,
              type: 'inventory',
              message: 'Item SKU-1234 stock level below reorder point',
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              status: 'warning',
            },
            {
              id: 3,
              type: 'vendor',
              message: 'Vendor XYZ Ltd performance review completed',
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              status: 'info',
            },
          ],
          vendorPerformance: [
            { vendor: 'ABC Corp', score: 92, trend: 'up' },
            { vendor: 'XYZ Ltd', score: 88, trend: 'up' },
            { vendor: 'DEF Inc', score: 85, trend: 'down' },
            { vendor: 'GHI Co', score: 91, trend: 'up' },
          ],
          inventoryOverview: {
            categories: ['Raw Materials', 'Packaging', 'Equipment', 'Supplies'],
            counts: [450, 320, 180, 250],
            lowStock: [12, 8, 3, 0],
          },
          forecasts: {
            demand: {
              nextWeek: 1250,
              nextMonth: 5200,
              trend: 'up',
              confidence: 0.85,
            },
            cost: {
              nextWeek: 125000,
              nextMonth: 485000,
              trend: 'stable',
              confidence: 0.78,
            },
          },
        };
        
        setDashboardData(mockData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Unable to load dashboard
        </h3>
        <p className="text-gray-500">
          There was an error loading the dashboard data. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-700">
            Overview of your vendor management operations
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            type="button"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Dashboard stats */}
      <DashboardStats stats={dashboardData.stats} />

      {/* Charts and overview sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendor Performance Chart */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Vendor Performance
            </h3>
            <VendorPerformanceChart data={dashboardData.vendorPerformance} />
          </div>
        </div>

        {/* Inventory Overview */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Inventory Overview
            </h3>
            <InventoryOverview items={dashboardData.inventoryOverview} />
          </div>
        </div>
      </div>

      {/* Forecast Summary */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Forecast Summary
          </h3>
                      <ForecastSummary forecasts={dashboardData.forecasts} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Recent Activity
          </h3>
          <RecentActivity activities={dashboardData.recentActivity} />
        </div>
      </div>
    </div>
  );
}

'use client';

import { DashboardStats } from '../../components/dashboard/DashboardStats';
import { RecentActivity } from '../../components/dashboard/RecentActivity';
import { VendorPerformanceChart } from '../../components/dashboard/VendorPerformanceChart';
import { InventoryOverview } from '../../components/dashboard/InventoryOverview';
import { ForecastSummary } from '../../components/dashboard/ForecastSummary';

export default function DashboardPage() {
  // Mock data for demonstration
  const stats = {
    totalVendors: 24,
    totalItems: 156,
    totalPOs: 89,
    totalForecasts: 45,
    activeVendors: 22,
    totalSpend: 125000,
    alerts: 3,
    completedPOs: 67,
  };

  const activities = [
    {
      id: '1',
      type: 'po' as const,
      action: 'created',
      description: 'Purchase Order PO-2024-0001 created for ABC Supplies',
      user: 'John Doe',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      status: 'success' as const,
    },
    {
      id: '2',
      type: 'inventory' as const,
      action: 'updated',
      description: 'Stock level updated for Item SKU-001',
      user: 'Jane Smith',
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      status: 'info' as const,
    },
    {
      id: '3',
      type: 'vendor' as const,
      action: 'approved',
      description: 'Vendor XYZ Corp approved for new contract',
      user: 'Mike Johnson',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      status: 'success' as const,
    },
  ];

  const vendorPerformance = [
    {
      vendorId: '1',
      vendorName: 'ABC Supplies',
      onTimeDeliveryRate: 95,
      qualityScore: 88,
      costCompetitiveness: 92,
      communicationScore: 85,
      overallScore: 90,
      totalOrders: 45,
      totalSpend: 25000,
    },
    {
      vendorId: '2',
      vendorName: 'XYZ Corp',
      onTimeDeliveryRate: 87,
      qualityScore: 92,
      costCompetitiveness: 78,
      communicationScore: 90,
      overallScore: 87,
      totalOrders: 32,
      totalSpend: 18000,
    },
    {
      vendorId: '3',
      vendorName: 'Quality Materials',
      onTimeDeliveryRate: 98,
      qualityScore: 95,
      costCompetitiveness: 85,
      communicationScore: 88,
      overallScore: 92,
      totalOrders: 28,
      totalSpend: 22000,
    },
  ];

  const inventoryItems = [
    {
      id: '1',
      name: 'Raw Material A',
      sku: 'RM-001',
      currentStock: 150,
      minStock: 100,
      maxStock: 500,
      category: 'Raw Materials',
      status: 'normal' as const,
      lastUpdated: new Date(),
    },
    {
      id: '2',
      name: 'Component B',
      sku: 'CP-002',
      currentStock: 25,
      minStock: 50,
      maxStock: 200,
      category: 'Components',
      status: 'low' as const,
      lastUpdated: new Date(),
    },
    {
      id: '3',
      name: 'Finished Product C',
      sku: 'FP-003',
      currentStock: 0,
      minStock: 10,
      maxStock: 100,
      category: 'Finished Goods',
      status: 'out' as const,
      lastUpdated: new Date(),
    },
  ];

  const forecasts = [
    {
      id: '1',
      itemId: '1',
      itemName: 'Raw Material A',
      forecastType: 'demand' as const,
      predictedValue: 200,
      actualValue: 185,
      confidence: 85,
      forecastDate: new Date(),
      horizon: 30,
      accuracy: 92,
    },
    {
      id: '2',
      itemId: '2',
      itemName: 'Component B',
      forecastType: 'cost' as const,
      predictedValue: 15.50,
      actualValue: 16.20,
      confidence: 78,
      forecastDate: new Date(),
      horizon: 60,
      accuracy: 96,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Vendor Management Platform</p>
      </div>

      {/* Stats Cards */}
      <DashboardStats stats={stats} />

      {/* Charts and Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VendorPerformanceChart data={vendorPerformance} />
        <InventoryOverview items={inventoryItems} />
      </div>

      {/* Forecasts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ForecastSummary forecasts={forecasts} />
        <RecentActivity activities={activities} />
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { apiClient } from '@/lib/api/client';
import Link from 'next/link';

interface DashboardStats {
  vendors: {
    total: number;
    active: number;
    pending: number;
  };
  inventory: {
    totalItems: number;
    lowStock: number;
    outOfStock: number;
    totalValue: number;
  };
  purchaseOrders: {
    total: number;
    pending: number;
    approved: number;
    completed: number;
    totalValue: number;
  };
  forecasts: {
    total: number;
    active: number;
    accuracy: number;
  };
}

const chartData = [
  { name: 'Jan', vendors: 12, orders: 45, revenue: 12500 },
  { name: 'Feb', vendors: 15, orders: 52, revenue: 13800 },
  { name: 'Mar', vendors: 18, orders: 48, revenue: 14200 },
  { name: 'Apr', vendors: 22, orders: 61, revenue: 16800 },
  { name: 'May', vendors: 25, orders: 55, revenue: 15500 },
  { name: 'Jun', vendors: 28, orders: 67, revenue: 18900 },
];

const vendorPerformanceData = [
  { name: 'Excellent', value: 35, color: '#10B981' },
  { name: 'Good', value: 45, color: '#3B82F6' },
  { name: 'Average', value: 15, color: '#F59E0B' },
  { name: 'Poor', value: 5, color: '#EF4444' },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // In a real app, you'd fetch this from your API
        // const vendorStats = await apiClient.get('/vendors/stats');
        // const inventoryStats = await apiClient.get('/inventory/stats');
        // const poStats = await apiClient.get('/purchase-orders/stats');
        // const forecastStats = await apiClient.get('/forecasts/stats');

        // Mock data for demo
        const mockStats: DashboardStats = {
          vendors: {
            total: 28,
            active: 25,
            pending: 3,
          },
          inventory: {
            totalItems: 156,
            lowStock: 12,
            outOfStock: 3,
            totalValue: 125000,
          },
          purchaseOrders: {
            total: 67,
            pending: 8,
            approved: 15,
            completed: 44,
            totalValue: 189000,
          },
          forecasts: {
            total: 24,
            active: 18,
            accuracy: 87.5,
          },
        };

        setStats(mockStats);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Unable to load dashboard data</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your Vendor Management overview</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.vendors.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.vendors.active} active, {stats.vendors.pending} pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inventory.totalItems}</div>
            <p className="text-xs text-muted-foreground">
              ${stats.inventory.totalValue.toLocaleString()} total value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Purchase Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.purchaseOrders.total}</div>
            <p className="text-xs text-muted-foreground">
              ${stats.purchaseOrders.totalValue.toLocaleString()} total value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Forecast Accuracy</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.forecasts.accuracy}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.forecasts.active} active forecasts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts and quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Alerts & Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.inventory.lowStock > 0 && (
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium">Low Stock Items</span>
                </div>
                <Badge variant="secondary">{stats.inventory.lowStock}</Badge>
              </div>
            )}
            {stats.inventory.outOfStock > 0 && (
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-sm font-medium">Out of Stock</span>
                </div>
                <Badge variant="destructive">{stats.inventory.outOfStock}</Badge>
              </div>
            )}
            {stats.purchaseOrders.pending > 0 && (
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">Pending Approvals</span>
                </div>
                <Badge variant="secondary">{stats.purchaseOrders.pending}</Badge>
              </div>
            )}
            <div className="pt-2">
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/inventory">View All Alerts</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/dashboard/vendors/new">Add New Vendor</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/inventory/new">Add Inventory Item</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/purchase-orders/new">Create Purchase Order</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/dashboard/forecasts/new">Generate Forecast</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Trends</CardTitle>
            <CardDescription>Vendor growth and order volume</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="vendors" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="orders" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vendor Performance</CardTitle>
            <CardDescription>Distribution by performance rating</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vendorPerformanceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {vendorPerformanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates and changes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">New vendor added: Fresh Ingredients Supply Co.</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <ShoppingCart className="h-4 w-4 text-blue-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">Purchase order PO-2024-0001 approved</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <Package className="h-4 w-4 text-orange-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">Low stock alert: Glass Jars 500ml</p>
                <p className="text-xs text-gray-500">6 hours ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

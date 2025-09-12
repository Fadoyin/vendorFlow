'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { DashboardLayout } from '@/components/ui/DashboardLayout'
import { supplierDashboardApi } from '@/lib/api';

interface Order {
  id: string;
  item: string;
  status: string;
  date: string;
  customer: string;
  quantity: number;
  totalAmount: string;
  expectedDelivery: string;
  urgency: string;
  orderDate: string;
}

interface OrdersResponse {
  orders: Order[];
  total: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export default function SupplierOrdersPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orderIdFilter, setOrderIdFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersData, setOrdersData] = useState<OrdersResponse | null>(null);
  const [allOrdersData, setAllOrdersData] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createOrderLoading, setCreateOrderLoading] = useState(false);

  useEffect(() => {
    loadOrders();
  }, [currentPage, statusFilter, orderIdFilter]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      
      // Load paginated orders for the table
      const paginatedData = await supplierDashboardApi.getSupplierOrders({
        status: statusFilter || undefined,
        orderId: orderIdFilter || undefined,
        page: currentPage,
        limit: 5
      });
      setOrdersData(paginatedData);

      // Load all orders for statistics calculation (without pagination)
      const allOrdersData = await supplierDashboardApi.getSupplierOrders({
        page: 1,
        limit: 1000, // Get a large number to capture all orders
      });
      setAllOrdersData(allOrdersData.orders);
      
      setError(null);
    } catch (err) {
      setError('Failed to load orders');
      console.error('Orders loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics from real data
  const calculateOrderStats = () => {
    if (!allOrdersData || allOrdersData.length === 0) {
      return {
        totalOrders: 0,
        pending: 0,
        inProgress: 0,
        completed: 0
      };
    }

    const totalOrders = allOrdersData.length;
    const pending = allOrdersData.filter(order => order.status === 'Pending').length;
    const inProgress = allOrdersData.filter(order => 
      order.status === 'Confirmed' || order.status === 'In Transit'
    ).length;
    const completed = allOrdersData.filter(order => order.status === 'Completed').length;

    return {
      totalOrders,
      pending,
      inProgress,
      completed
    };
  };

  const orderStats = calculateOrderStats();

  const handleExportOrders = async () => {
    try {
      // Get all orders for export (not just current page)
      const allOrdersData = await supplierDashboardApi.getSupplierOrders({
        status: statusFilter || undefined,
        orderId: orderIdFilter || undefined,
        page: 1,
        limit: 1000 // Get all orders
      });

      if (allOrdersData.orders.length === 0) {
        alert('No orders to export');
        return;
      }

      // Create CSV content
      const csvHeaders = 'Order ID,Date,Customer,Item,Quantity,Total Amount,Status,Expected Delivery\n';
      const csvContent = allOrdersData.orders.map(order => 
        `${order.id},${order.orderDate},${order.customer},"${order.item}",${order.quantity},${order.totalAmount},${order.status},${order.expectedDelivery}`
      ).join('\n');

      const fullCsv = csvHeaders + csvContent;

      // Create and download file
      const blob = new Blob([fullCsv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `supplier-orders-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Export error:', err);
      alert('Failed to export orders');
    }
  };

  const handleCreateOrder = () => {
    setShowCreateModal(true);
  };

  const handleCreateOrderSubmit = async (formData: any) => {
    try {
      setCreateOrderLoading(true);
      
      // Call the real backend API
      await supplierDashboardApi.createOrder(formData);
      
      alert('Order created successfully!');
      setShowCreateModal(false);
      
      // Reload orders to show the new one
      await loadOrders();
      
    } catch (err) {
      console.error('Create order error:', err);
      alert('Failed to create order. Please check the console for details.');
    } finally {
      setCreateOrderLoading(false);
    }
  };

  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
  };

  const handleViewOrder = (order: Order) => {
    // For now, show order details in an alert. In a real app, this would open a modal or navigate to a detail page
    const orderDetails = `
Order Details:
- Order ID: ${order.id}
- Customer: ${order.customer}
- Item: ${order.item}
- Quantity: ${order.quantity}
- Total Amount: ${order.totalAmount}
- Status: ${order.status}
- Order Date: ${order.orderDate}
- Expected Delivery: ${order.expectedDelivery}
    `.trim();
    
    alert(orderDetails);
  };

  const handleUpdateOrder = (order: Order) => {
    // For now, show available status updates. In a real app, this would open an update modal
    const currentStatus = order.status;
    const nextStatuses = {
      'Pending': ['Confirmed', 'Cancelled'],
      'Confirmed': ['In Transit', 'Cancelled'], 
      'In Transit': ['Completed', 'Cancelled'],
      'Completed': ['Completed'] // No changes for completed orders
    };
    
    const availableStatuses = nextStatuses[currentStatus as keyof typeof nextStatuses] || [];
    
    if (availableStatuses.length === 0 || (availableStatuses.length === 1 && availableStatuses[0] === currentStatus)) {
      alert(`Order ${order.id} is already ${currentStatus.toLowerCase()} and cannot be updated further.`);
      return;
    }
    
    const statusOptions = availableStatuses.map((status, index) => `${index + 1}. ${status}`).join('\n');
    const choice = prompt(`Update order ${order.id} status from "${currentStatus}" to:\n\n${statusOptions}\n\nEnter the number of your choice:`);
    
    if (choice && !isNaN(parseInt(choice))) {
      const choiceIndex = parseInt(choice) - 1;
      if (choiceIndex >= 0 && choiceIndex < availableStatuses.length) {
        const newStatus = availableStatuses[choiceIndex];
        alert(`Order ${order.id} status would be updated to "${newStatus}". (This will be implemented when backend update API is ready)`);
        // TODO: Call API to update order status
        // await supplierDashboardApi.updateOrderStatus(order.id, newStatus);
        // loadOrders(); // Refresh the orders list
      }
    }
  };

  const handleTrackOrder = (order: Order) => {
    // For now, show tracking information. In a real app, this would show detailed tracking
    const trackingInfo = `
Tracking Information for Order ${order.id}:

📋 Order Placed: ${order.orderDate}
📦 Current Status: ${order.status}
🚚 Expected Delivery: ${order.expectedDelivery}

Status History:
- Order Placed (${order.orderDate})
${order.status === 'Confirmed' || order.status === 'In Transit' || order.status === 'Completed' ? `- Order Confirmed` : ''}
${order.status === 'In Transit' || order.status === 'Completed' ? `- Order Dispatched` : ''}
${order.status === 'Completed' ? `- Order Delivered` : ''}

${order.status === 'Pending' ? '⏳ Waiting for supplier confirmation' : ''}
${order.status === 'Confirmed' ? '✅ Order confirmed, preparing for dispatch' : ''}
${order.status === 'In Transit' ? '🚚 Order is on the way' : ''}
${order.status === 'Completed' ? '✅ Order delivered successfully' : ''}
    `.trim();
    
    alert(trackingInfo);
  };

  // Use real data from API or fallback to empty array
  const orders = ordersData?.orders || [];

  // No need for client-side filtering since API handles it
  const filteredOrders = orders;
  const paginatedOrders = orders;
  
  // Use API pagination data
  const totalPages = ordersData?.totalPages || 1;
  const startIndex = ordersData ? (ordersData.currentPage - 1) * 5 : 0;
  const totalResults = ordersData?.total || 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'In Transit':
        return 'bg-purple-100 text-purple-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Header - Dark Grey */}
      <DashboardHeader />

      <div className="flex">
        {/* Left Sidebar - Supplier Specific */}
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:bg-white lg:shadow-sm lg:min-h-screen lg:border-r lg:border-gray-200" style={{width: '16rem', minWidth: '16rem', maxWidth: '16rem'}}>
          <div className="pt-6"></div>
          <nav className="flex-1 px-4 space-y-1">
            <Link href="/dashboard/supplier" className="flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-150 ease-in-out hover:scale-105 text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              </svg>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link href="/dashboard/supplier/orders" className="flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-150 ease-in-out hover:scale-105 bg-blue-50 text-blue-600 hover:shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-medium">Orders</span>
            </Link>
            <Link href="/dashboard/supplier/profile" className="flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-150 ease-in-out hover:scale-105 text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="font-medium">Profile Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="dashboard-content pt-16">
          {/* Page Title and Actions */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Orders</h1>
              <p className="text-lg text-gray-600 mt-2">Manage and track all customer orders</p>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={loadOrders}
                disabled={loading}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Refreshing...' : 'Refresh Data'}
              </button>
              <button 
                onClick={handleExportOrders}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Export Orders
              </button>
              <button 
                onClick={handleCreateOrder}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Create Order
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Orders</p>
                  <p className="text-4xl font-bold text-gray-900">{loading ? '...' : orderStats.totalOrders}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-4xl font-bold text-gray-900">{loading ? '...' : orderStats.pending}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-4xl font-bold text-gray-900">{loading ? '...' : orderStats.inProgress}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-4xl font-bold text-gray-900">{loading ? '...' : orderStats.completed}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="orderId" className="block text-base font-medium text-gray-700 mb-2">
                  Order ID
                </label>
                <input
                  type="text"
                  id="orderId"
                  placeholder="Search by order ID..."
                  value={orderIdFilter}
                  onChange={(e) => setOrderIdFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 text-base"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="status" className="block text-base font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 text-base"
                >
                  <option value="">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-base">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">All Orders</h3>
                <div className="flex items-center space-x-3">
                  {error && (
                    <span className="text-sm text-red-600">Failed to load orders</span>
                  )}
                  <button
                    onClick={loadOrders}
                    disabled={loading}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      loading 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {loading ? 'Loading...' : 'Refresh'}
                  </button>
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Order Details
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Items & Quantity
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Total Amount
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <div className="text-gray-500">Loading orders...</div>
                      </td>
                    </tr>
                  ) : paginatedOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <svg className="w-12 h-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No Orders Found</h3>
                          <p className="text-gray-500 mb-4">You haven't received any orders yet.</p>
                          <p className="text-sm text-gray-400">Orders will appear here once customers start placing them.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-base font-medium text-gray-900">{order.id}</div>
                            <div className="text-sm text-gray-500">{order.orderDate}</div>
                            <div className="text-sm text-gray-500">Expected: {order.expectedDelivery}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-base text-gray-900">{order.customer}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-base text-gray-900">{order.item}</div>
                          <div className="text-sm text-gray-500">Qty: {order.quantity}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-base font-medium text-gray-900">{order.totalAmount}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-base font-medium">
                          <div className="flex space-x-2">
                            <button 
                              onClick={() => handleViewOrder(order)}
                              className="text-blue-600 hover:text-blue-900 transition-colors"
                            >
                              View
                            </button>
                            <button 
                              onClick={() => handleUpdateOrder(order)}
                              className="text-green-600 hover:text-green-900 transition-colors"
                            >
                              Update
                            </button>
                            <button 
                              onClick={() => handleTrackOrder(order)}
                              className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                              Track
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
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-base text-gray-700">
                  {loading ? 'Loading...' : `Showing ${startIndex + 1} to ${Math.min(startIndex + 5, totalResults)} of ${totalResults} results`}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1 || loading}
                    className="px-3 py-2 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="px-3 py-2 text-base font-medium text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages || loading}
                    className="px-3 py-2 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <CreateOrderModal
              onSubmit={handleCreateOrderSubmit}
              onClose={handleCloseCreateModal}
              loading={createOrderLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Create Order Modal Component
interface CreateOrderModalProps {
  onSubmit: (formData: any) => void;
  onClose: () => void;
  loading: boolean;
}

function CreateOrderModal({ onSubmit, onClose, loading }: CreateOrderModalProps) {
  const [formData, setFormData] = useState({
    customer: '',
    item: '',
    quantity: '',
    totalAmount: '',
    expectedDelivery: '',
    status: 'Pending',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.customer || !formData.item || !formData.quantity || !formData.totalAmount) {
      alert('Please fill in all required fields');
      return;
    }

    // Generate order ID
    const orderData = {
      ...formData,
      id: 'ORD' + Date.now().toString().slice(-5),
      orderDate: new Date().toISOString().split('T')[0],
      quantity: parseInt(formData.quantity),
      totalAmount: formData.totalAmount.startsWith('$') ? formData.totalAmount : `$${formData.totalAmount}`
    };

    onSubmit(orderData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create New Order</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          disabled={loading}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer */}
        <div>
          <label htmlFor="customer" className="block text-sm font-medium text-gray-700 mb-1">
            Customer Name *
          </label>
          <input
            type="text"
            id="customer"
            name="customer"
            value={formData.customer}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            placeholder="Enter customer name"
            required
            disabled={loading}
          />
        </div>

        {/* Item */}
        <div>
          <label htmlFor="item" className="block text-sm font-medium text-gray-700 mb-1">
            Item Description *
          </label>
          <input
            type="text"
            id="item"
            name="item"
            value={formData.item}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            placeholder="Enter item description"
            required
            disabled={loading}
          />
        </div>

        {/* Quantity and Amount Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity *
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              placeholder="0"
              min="1"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="totalAmount" className="block text-sm font-medium text-gray-700 mb-1">
              Total Amount *
            </label>
            <input
              type="text"
              id="totalAmount"
              name="totalAmount"
              value={formData.totalAmount}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              placeholder="$0.00"
              required
              disabled={loading}
            />
          </div>
        </div>

        {/* Expected Delivery and Status Row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expectedDelivery" className="block text-sm font-medium text-gray-700 mb-1">
              Expected Delivery
            </label>
            <input
              type="date"
              id="expectedDelivery"
              name="expectedDelivery"
              value={formData.expectedDelivery}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              disabled={loading}
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In Transit">In Transit</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            placeholder="Additional notes or requirements..."
            disabled={loading}
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Order'}
          </button>
        </div>
      </form>
    </div>
  );
}

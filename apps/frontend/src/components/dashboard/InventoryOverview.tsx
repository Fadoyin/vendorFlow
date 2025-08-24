'use client';

// Removed Card imports since we're using custom styled divs
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Package, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  category: string;
  status: 'normal' | 'low' | 'high' | 'out';
  lastUpdated: Date;
}

interface InventoryOverviewProps {
  items: InventoryItem[];
}

export function InventoryOverview({ items }: InventoryOverviewProps) {
  // Safety check: ensure items is an array
  if (!Array.isArray(items)) {
    return (
      <div className="text-center py-8 text-gray-500">
        <Package className="h-12 w-12 mx-auto mb-2 text-gray-300" />
        <p>No inventory data available</p>
      </div>
    );
  }

  const getStockStatus = (item: InventoryItem) => {
    const stockPercentage = (item.maxStock > 0) ? (item.currentStock / item.maxStock) * 100 : 0;
    
    if (item.currentStock === 0) return { status: 'Out of Stock', color: 'text-red-600', bgColor: 'bg-red-50', icon: AlertTriangle };
    if (item.currentStock <= item.minStock) return { status: 'Low Stock', color: 'text-orange-600', bgColor: 'bg-orange-50', icon: AlertTriangle };
    if (stockPercentage >= 90) return { status: 'High Stock', color: 'text-blue-600', bgColor: 'bg-blue-50', icon: Clock };
    return { status: 'Normal', color: 'text-green-600', bgColor: 'bg-green-50', icon: CheckCircle };
  };

  const getStockPercentage = (item: InventoryItem) => {
    if (item.maxStock <= 0) return 0;
    return Math.min((item.currentStock / item.maxStock) * 100, 100);
  };

  const lowStockItems = items.filter(item => item.currentStock <= item.minStock);
  const outOfStockItems = items.filter(item => item.currentStock === 0);
  const highStockItems = items.filter(item => item.maxStock > 0 && (item.currentStock / item.maxStock) * 100 >= 90);

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200 shadow-sm">
          <div className="text-3xl font-bold text-green-700">{items.length}</div>
          <div className="text-sm text-green-800 font-medium">Total Items</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200 shadow-sm">
          <div className="text-3xl font-bold text-red-700">{outOfStockItems.length}</div>
          <div className="text-sm text-red-800 font-medium">Out of Stock</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200 shadow-sm">
          <div className="text-3xl font-bold text-orange-700">{lowStockItems.length}</div>
          <div className="text-sm text-orange-800 font-medium">Low Stock</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 shadow-sm">
          <div className="text-3xl font-bold text-blue-700">{highStockItems.length}</div>
          <div className="text-sm text-blue-800 font-medium">High Stock</div>
        </div>
      </div>

      {/* Stock Alerts */}
      {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Stock Alerts</h4>
          <div className="space-y-2">
            {outOfStockItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-red-50 to-red-100 rounded-xl border border-red-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500 rounded-full">
                    <AlertTriangle className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-red-900">{item.name}</div>
                    <div className="text-sm text-red-700">SKU: {item.sku}</div>
                  </div>
                </div>
                <Badge variant="destructive" className="px-3 py-1 font-medium">Out of Stock</Badge>
              </div>
            ))}
            {lowStockItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-500 rounded-full">
                    <AlertTriangle className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-orange-900">{item.name}</div>
                    <div className="text-sm text-orange-700">
                      {item.currentStock} / {item.minStock} (min)
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="px-3 py-1 font-medium">Low Stock</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stock Levels */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Stock Levels</h4>
        <div className="space-y-3">
          {items.slice(0, 5).map((item) => {
            const { status, color, bgColor, icon: Icon } = getStockStatus(item);
            const stockPercentage = getStockPercentage(item);
            
            return (
              <div key={item.id} className="p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${bgColor}`}>
                      <Icon className={`h-4 w-4 ${color}`} />
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">{item.name}</span>
                      <Badge variant="outline" className="ml-2 text-xs font-medium">{item.category}</Badge>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {item.currentStock} / {item.maxStock}
                  </span>
                </div>
                
                <div className="mb-3">
                  <Progress value={stockPercentage} className="h-3 rounded-full" />
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">SKU: {item.sku}</span>
                  <span className={`font-bold ${color}`}>{stockPercentage.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

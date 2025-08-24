'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  const getStockStatus = (item: InventoryItem) => {
    const stockPercentage = (item.currentStock / item.maxStock) * 100;
    
    if (item.currentStock === 0) return { status: 'Out of Stock', color: 'text-red-600', bgColor: 'bg-red-50', icon: AlertTriangle };
    if (item.currentStock <= item.minStock) return { status: 'Low Stock', color: 'text-orange-600', bgColor: 'bg-orange-50', icon: AlertTriangle };
    if (stockPercentage >= 90) return { status: 'High Stock', color: 'text-blue-600', bgColor: 'bg-blue-50', icon: Clock };
    return { status: 'Normal', color: 'text-green-600', bgColor: 'bg-green-50', icon: CheckCircle };
  };

  const getStockPercentage = (item: InventoryItem) => {
    return Math.min((item.currentStock / item.maxStock) * 100, 100);
  };

  const lowStockItems = items.filter(item => item.currentStock <= item.minStock);
  const outOfStockItems = items.filter(item => item.currentStock === 0);
  const highStockItems = items.filter(item => (item.currentStock / item.maxStock) * 100 >= 90);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          Inventory Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{items.length}</div>
              <div className="text-sm text-green-800">Total Items</div>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{outOfStockItems.length}</div>
              <div className="text-sm text-red-800">Out of Stock</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{lowStockItems.length}</div>
              <div className="text-sm text-orange-800">Low Stock</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{highStockItems.length}</div>
              <div className="text-sm text-blue-800">High Stock</div>
            </div>
          </div>

          {/* Stock Alerts */}
          {(lowStockItems.length > 0 || outOfStockItems.length > 0) && (
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Stock Alerts</h4>
              <div className="space-y-2">
                {outOfStockItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <div>
                        <div className="font-medium text-red-900">{item.name}</div>
                        <div className="text-sm text-red-700">SKU: {item.sku}</div>
                      </div>
                    </div>
                    <Badge variant="destructive">Out of Stock</Badge>
                  </div>
                ))}
                {lowStockItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <div>
                        <div className="font-medium text-orange-900">{item.name}</div>
                        <div className="text-sm text-orange-700">
                          {item.currentStock} / {item.minStock} (min)
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary">Low Stock</Badge>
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
                  <div key={item.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${color}`} />
                        <span className="font-medium text-gray-900">{item.name}</span>
                        <Badge variant="outline" className="text-xs">{item.category}</Badge>
                      </div>
                      <span className="text-sm text-gray-600">
                        {item.currentStock} / {item.maxStock}
                      </span>
                    </div>
                    
                    <Progress value={stockPercentage} className="h-2" />
                    
                    <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                      <span>SKU: {item.sku}</span>
                      <span>{stockPercentage.toFixed(1)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

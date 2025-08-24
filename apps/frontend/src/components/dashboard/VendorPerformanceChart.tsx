'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Award, AlertTriangle } from 'lucide-react';

interface VendorPerformance {
  vendorId: string;
  vendorName: string;
  onTimeDeliveryRate: number;
  qualityScore: number;
  costCompetitiveness: number;
  communicationScore: number;
  overallScore: number;
  totalOrders: number;
  totalSpend: number;
}

interface VendorPerformanceChartProps {
  data: VendorPerformance[];
}

export function VendorPerformanceChart({ data }: VendorPerformanceChartProps) {
  const chartData = data.map(vendor => ({
    name: vendor.vendorName,
    'On-Time Delivery': vendor.onTimeDeliveryRate,
    'Quality Score': vendor.qualityScore,
    'Cost Competitiveness': vendor.costCompetitiveness,
    'Communication': vendor.communicationScore,
    'Overall Score': vendor.overallScore,
  }));

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

  const getPerformanceStatus = (overallScore: number) => {
    if (overallScore >= 90) return { status: 'Excellent', color: 'text-green-600', icon: Award };
    if (overallScore >= 75) return { status: 'Good', color: 'text-blue-600', icon: TrendingUp };
    if (overallScore >= 60) return { status: 'Fair', color: 'text-yellow-600', icon: TrendingUp };
    return { status: 'Needs Improvement', color: 'text-red-600', icon: AlertTriangle };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Vendor Performance Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Performance Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.slice(0, 4).map((vendor) => {
              const { status, color, icon: Icon } = getPerformanceStatus(vendor.overallScore);
              return (
                <div key={vendor.vendorId} className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-sm font-medium text-gray-900 mb-1">
                    {vendor.vendorName}
                  </div>
                  <div className={`text-lg font-bold ${color} mb-1`}>
                    {vendor.overallScore}%
                  </div>
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-600">
                    <Icon className="h-3 w-3" />
                    {status}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chart */}
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="On-Time Delivery" fill={colors[0]} />
                <Bar dataKey="Quality Score" fill={colors[1]} />
                <Bar dataKey="Cost Competitiveness" fill={colors[2]} />
                <Bar dataKey="Communication" fill={colors[3]} />
                <Bar dataKey="Overall Score" fill={colors[4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 justify-center">
            {['On-Time Delivery', 'Quality Score', 'Cost Competitiveness', 'Communication', 'Overall Score'].map((metric, index) => (
              <div key={metric} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: colors[index] }}
                />
                <span className="text-sm text-gray-600">{metric}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

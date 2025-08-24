'use client';

// Removed Card imports since we're using custom styled divs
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
  // Safety check: ensure data is an array
  if (!Array.isArray(data)) {
    return (
      <div className="text-center py-8 text-gray-500">
        <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-300" />
        <p>No vendor performance data available</p>
      </div>
    );
  }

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
    <div className="space-y-6">
      {/* Performance Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {data.slice(0, 4).map((vendor) => {
          const { status, color, icon: Icon } = getPerformanceStatus(vendor.overallScore);
          return (
            <div key={vendor.vendorId} className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105">
              <div className="text-sm font-semibold text-gray-900 mb-2">
                {vendor.vendorName}
              </div>
              <div className={`text-2xl font-bold ${color} mb-2`}>
                {vendor.overallScore}%
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
                <Icon className="h-4 w-4" />
                <span className="font-medium">{status}</span>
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
  );
}

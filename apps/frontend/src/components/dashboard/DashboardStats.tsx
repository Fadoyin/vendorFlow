'use client';

// Removed Card imports since we're using custom styled divs
import { 
  Building2, 
  Package, 
  FileText, 
  TrendingUp,
  Users,
  DollarSign,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface DashboardStatsProps {
  stats: {
    totalVendors: number;
    totalItems: number;
    totalPOs: number;
    totalForecasts: number;
    activeVendors: number;
    totalSpend: number;
    alerts: number;
    completedPOs: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: 'Total Vendors',
      value: stats.totalVendors,
      icon: Building2,
      description: 'Active suppliers',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
      borderColor: 'border-blue-200',
      iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    {
      title: 'Inventory Items',
      value: stats.totalItems,
      icon: Package,
      description: 'SKUs managed',
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
      borderColor: 'border-green-200',
      iconBg: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    {
      title: 'Purchase Orders',
      value: stats.totalPOs,
      icon: FileText,
      description: 'Active POs',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
      borderColor: 'border-purple-200',
      iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      title: 'ML Forecasts',
      value: stats.totalForecasts,
      icon: TrendingUp,
      description: 'Predictions',
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
      borderColor: 'border-orange-200',
      iconBg: 'bg-gradient-to-br from-orange-500 to-orange-600'
    },
    {
      title: 'Active Vendors',
      value: stats.activeVendors,
      icon: Users,
      description: 'Currently active',
      color: 'text-indigo-600',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
      borderColor: 'border-indigo-200',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
    },
    {
      title: 'Total Spend',
      value: `$${stats.totalSpend.toLocaleString()}`,
      icon: DollarSign,
      description: 'This month',
      color: 'text-emerald-600',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
      borderColor: 'border-emerald-200',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-emerald-600'
    },
    {
      title: 'Alerts',
      value: stats.alerts,
      icon: AlertTriangle,
      description: 'Require attention',
      color: 'text-red-600',
      bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
      borderColor: 'border-red-200',
      iconBg: 'bg-gradient-to-br from-red-500 to-red-600'
    },
    {
      title: 'Completed POs',
      value: stats.completedPOs,
      icon: CheckCircle,
      description: 'Successfully closed',
      color: 'text-teal-600',
      bgColor: 'bg-gradient-to-br from-teal-50 to-teal-100',
      borderColor: 'border-teal-200',
      iconBg: 'bg-gradient-to-br from-teal-500 to-teal-600'
    }
  ];

  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <div 
            key={index} 
            className={`group relative overflow-hidden rounded-2xl ${stat.bgColor} border ${stat.borderColor} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-current to-transparent rounded-full -translate-y-16 translate-x-16"></div>
            </div>
            
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.iconBg} shadow-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <p className="text-sm text-gray-600 font-medium">
                    {stat.description}
                  </p>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {stat.title}
              </h3>
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Inventory Items',
      value: stats.totalItems,
      icon: Package,
      description: 'SKUs managed',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Purchase Orders',
      value: stats.totalPOs,
      icon: FileText,
      description: 'Active POs',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'ML Forecasts',
      value: stats.totalForecasts,
      icon: TrendingUp,
      description: 'Predictions',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Active Vendors',
      value: stats.activeVendors,
      icon: Users,
      description: 'Currently active',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Total Spend',
      value: `$${stats.totalSpend.toLocaleString()}`,
      icon: DollarSign,
      description: 'This month',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      title: 'Alerts',
      value: stats.alerts,
      icon: AlertTriangle,
      description: 'Require attention',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Completed POs',
      value: stats.completedPOs,
      icon: CheckCircle,
      description: 'Successfully closed',
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const IconComponent = stat.icon;
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <IconComponent className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

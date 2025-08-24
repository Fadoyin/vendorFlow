'use client';

// Removed Card imports since we're using custom styled divs
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, User, Building2, Package, FileText, TrendingUp } from 'lucide-react';

interface Activity {
  id: string;
  type: 'vendor' | 'inventory' | 'po' | 'forecast' | 'user';
  action: string;
  description: string;
  user: string;
  timestamp: Date;
  status?: 'success' | 'warning' | 'error' | 'info';
}

interface RecentActivityProps {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'vendor':
        return <Building2 className="h-4 w-4" />;
      case 'inventory':
        return <Package className="h-4 w-4" />;
      case 'po':
        return <FileText className="h-4 w-4" />;
      case 'forecast':
        return <TrendingUp className="h-4 w-4" />;
      case 'user':
        return <User className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status?: Activity['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'info':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="group p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <Avatar className="h-10 w-10 ring-2 ring-white shadow-sm">
                <AvatarImage src="" alt={activity.user} />
                <AvatarFallback className="text-sm font-semibold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {activity.user.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-semibold text-gray-900">
                  {activity.user}
                </span>
                <span className="text-sm text-gray-600 font-medium">
                  {activity.action}
                </span>
                {activity.status && (
                  <Badge className={`text-xs px-2 py-1 font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </Badge>
                )}
              </div>
              
              <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                {activity.description}
              </p>
              
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="p-1.5 bg-white rounded-full shadow-sm">
                  {getActivityIcon(activity.type)}
                </div>
                <span className="font-medium">{formatTimeAgo(activity.timestamp)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {activities.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Clock className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>No recent activity</p>
        </div>
      )}
    </div>
  );
}

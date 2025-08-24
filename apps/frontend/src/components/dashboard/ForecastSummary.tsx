'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, Target, Calendar } from 'lucide-react';

interface Forecast {
  id: string;
  itemId: string;
  itemName: string;
  forecastType: 'demand' | 'cost' | 'vendor_performance';
  predictedValue: number;
  actualValue?: number;
  confidence: number;
  forecastDate: Date;
  horizon: number; // days ahead
  accuracy?: number;
}

interface ForecastSummaryProps {
  forecasts: Forecast[];
}

export function ForecastSummary({ forecasts }: ForecastSummaryProps) {
  const demandForecasts = forecasts.filter(f => f.forecastType === 'demand');
  const costForecasts = forecasts.filter(f => f.forecastType === 'cost');
  
  const chartData = demandForecasts.slice(0, 7).map(forecast => ({
    name: forecast.itemName,
    predicted: forecast.predictedValue,
    actual: forecast.actualValue || 0,
    date: new Date(forecast.forecastDate).toLocaleDateString(),
  }));

  const getForecastAccuracy = (forecast: Forecast) => {
    if (!forecast.actualValue) return { status: 'Pending', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    
    const accuracy = Math.abs(forecast.predictedValue - forecast.actualValue) / forecast.actualValue * 100;
    
    if (accuracy <= 10) return { status: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (accuracy <= 20) return { status: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (accuracy <= 30) return { status: 'Fair', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { status: 'Poor', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-blue-600';
    if (confidence >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          ML Forecast Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{forecasts.length}</div>
              <div className="text-sm text-blue-800">Total Forecasts</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{demandForecasts.length}</div>
              <div className="text-sm text-green-800">Demand Forecasts</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{costForecasts.length}</div>
              <div className="text-sm text-purple-800">Cost Forecasts</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {forecasts.filter(f => f.confidence >= 80).length}
              </div>
              <div className="text-sm text-orange-800">High Confidence</div>
            </div>
          </div>

          {/* Demand Forecast Chart */}
          {chartData.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Demand Forecast vs Actual</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="predicted" 
                      stackId="1" 
                      stroke="#3b82f6" 
                      fill="#3b82f6" 
                      fillOpacity={0.3}
                      name="Predicted"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="actual" 
                      stackId="1" 
                      stroke="#10b981" 
                      fill="#10b981" 
                      fillOpacity={0.3}
                      name="Actual"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Recent Forecasts */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Recent Forecasts</h4>
            <div className="space-y-2">
              {forecasts.slice(0, 5).map((forecast) => {
                const accuracy = getForecastAccuracy(forecast);
                return (
                  <div key={forecast.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-full">
                        <Target className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{forecast.itemName}</div>
                        <div className="text-sm text-gray-600 capitalize">
                          {forecast.forecastType.replace('_', ' ')} • {forecast.horizon} days ahead
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-medium text-gray-900">
                        {forecast.forecastType === 'cost' ? '$' : ''}{forecast.predictedValue.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${accuracy.bgColor} ${accuracy.color}`}
                        >
                          {accuracy.status}
                        </Badge>
                        <span className={`text-xs ${getConfidenceColor(forecast.confidence)}`}>
                          {forecast.confidence}% confidence
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Forecast Insights */}
          <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">AI Insights</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span>Demand expected to increase by 15% next month</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-600" />
                <span>Raw material costs projected to decrease by 8%</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <span>Optimal reorder timing: 2 weeks from now</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

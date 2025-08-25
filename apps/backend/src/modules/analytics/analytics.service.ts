import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order } from '@/common/schemas/order.schema';
import { Supplier } from '@/common/schemas/supplier.schema';
import { Forecast } from '../forecasting/schemas/forecast.schema';
import { PaymentTransaction } from '../payments/schemas/payment-transaction.schema';
import { Notification } from '../notifications/schemas/notification.schema';

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);

  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<Order>,
    @InjectModel(Supplier.name) private readonly supplierModel: Model<Supplier>,
    @InjectModel(Forecast.name) private readonly forecastModel: Model<Forecast>,
    @InjectModel(PaymentTransaction.name)
    private readonly paymentModel: Model<PaymentTransaction>,
    @InjectModel(Notification.name)
    private readonly notificationModel: Model<Notification>,
  ) {}

  async getDashboardStats(
    vendorId?: string,
    startDate?: Date,
    endDate?: Date,
  ): Promise<any> {
    try {
      const filter: any = {};
      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      const dateFilter: any = {};
      if (startDate && endDate) {
        dateFilter.createdAt = { $gte: startDate, $lte: endDate };
      }

      const [
        orderStats,
        supplierStats,
        forecastStats,
        paymentStats,
        notificationStats,
      ] = await Promise.all([
        this.getOrderStats(filter, dateFilter),
        this.getSupplierStats(filter, dateFilter),
        this.getForecastStats(filter, dateFilter),
        this.getPaymentStats(filter, dateFilter),
        this.getNotificationStats(filter, dateFilter),
      ]);

      return {
        orders: orderStats,
        suppliers: supplierStats,
        forecasts: forecastStats,
        payments: paymentStats,
        notifications: notificationStats,
        summary: {
          totalOrders: orderStats.totalOrders,
          totalSuppliers: supplierStats.totalSuppliers,
          totalForecasts: forecastStats.totalForecasts,
          totalRevenue: paymentStats.totalRevenue,
          unreadNotifications: notificationStats.unreadNotifications,
        },
      };
    } catch (error) {
      this.logger.error(`Error getting dashboard stats: ${error.message}`);
      throw new BadRequestException('Failed to retrieve dashboard statistics');
    }
  }

  private async getOrderStats(filter: any, dateFilter: any): Promise<any> {
    const matchStage = { ...filter, ...dateFilter };

    const stats = await this.orderModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' },
          ordersByStatus: {
            $push: {
              status: '$status',
              amount: '$totalAmount',
            },
          },
        },
      },
    ]);

    if (stats.length === 0) {
      return {
        totalOrders: 0,
        totalAmount: 0,
        avgOrderValue: 0,
        ordersByStatus: {},
        statusBreakdown: {},
      };
    }

    const stat = stats[0];
    const statusBreakdown = stat.ordersByStatus.reduce(
      (acc: any, order: any) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
      },
      {},
    );

    return {
      totalOrders: stat.totalOrders,
      totalAmount: stat.totalAmount,
      avgOrderValue: stat.avgOrderValue,
      statusBreakdown,
    };
  }

  private async getSupplierStats(filter: any, dateFilter: any): Promise<any> {
    const matchStage = { ...filter, ...dateFilter };

    const stats = await this.supplierModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalSuppliers: { $sum: 1 },
          suppliersByCategory: {
            $push: {
              category: '$category',
              status: '$status',
            },
          },
          suppliersByStatus: {
            $push: '$status',
          },
        },
      },
    ]);

    if (stats.length === 0) {
      return {
        totalSuppliers: 0,
        suppliersByCategory: {},
        suppliersByStatus: {},
      };
    }

    const stat = stats[0];
    const categoryBreakdown = stat.suppliersByCategory.reduce(
      (acc: any, supplier: any) => {
        acc[supplier.category] = (acc[supplier.category] || 0) + 1;
        return acc;
      },
      {},
    );

    const statusBreakdown = stat.suppliersByStatus.reduce(
      (acc: any, status: any) => {
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      {},
    );

    return {
      totalSuppliers: stat.totalSuppliers,
      suppliersByCategory: categoryBreakdown,
      suppliersByStatus: statusBreakdown,
    };
  }

  private async getForecastStats(filter: any, dateFilter: any): Promise<any> {
    const matchStage = { ...filter, ...dateFilter };

    const stats = await this.forecastModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalForecasts: { $sum: 1 },
          forecastsByType: {
            $push: {
              type: '$type',
              status: '$status',
              model: '$forecastModel',
            },
          },
          avgConfidenceLevel: { $avg: '$confidenceLevel' },
          avgProcessingTime: { $avg: '$metadata.processingTime' },
        },
      },
    ]);

    if (stats.length === 0) {
      return {
        totalForecasts: 0,
        forecastsByType: {},
        forecastsByStatus: {},
        forecastsByModel: {},
        avgConfidenceLevel: 0,
        avgProcessingTime: 0,
      };
    }

    const stat = stats[0];
    const typeBreakdown = stat.forecastsByType.reduce(
      (acc: any, forecast: any) => {
        acc[forecast.type] = (acc[forecast.type] || 0) + 1;
        return acc;
      },
      {},
    );

    const statusBreakdown = stat.forecastsByType.reduce(
      (acc: any, forecast: any) => {
        acc[forecast.status] = (acc[forecast.status] || 0) + 1;
        return acc;
      },
      {},
    );

    const modelBreakdown = stat.forecastsByType.reduce(
      (acc: any, forecast: any) => {
        acc[forecast.model] = (acc[forecast.model] || 0) + 1;
        return acc;
      },
      {},
    );

    return {
      totalForecasts: stat.totalForecasts,
      forecastsByType: typeBreakdown,
      forecastsByStatus: statusBreakdown,
      forecastsByModel: modelBreakdown,
      avgConfidenceLevel: stat.avgConfidenceLevel,
      avgProcessingTime: stat.avgProcessingTime,
    };
  }

  private async getPaymentStats(filter: any, dateFilter: any): Promise<any> {
    const matchStage = { ...filter, ...dateFilter };

    const stats = await this.paymentModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalPayments: { $sum: 1 },
          totalRevenue: { $sum: '$amount' },
          avgPaymentAmount: { $avg: '$amount' },
          paymentsByStatus: {
            $push: {
              status: '$status',
              amount: '$amount',
              method: '$paymentMethod',
            },
          },
        },
      },
    ]);

    if (stats.length === 0) {
      return {
        totalPayments: 0,
        totalRevenue: 0,
        avgPaymentAmount: 0,
        paymentsByStatus: {},
        paymentsByMethod: {},
      };
    }

    const stat = stats[0];
    const statusBreakdown = stat.paymentsByStatus.reduce(
      (acc: any, payment: any) => {
        acc[payment.status] = (acc[payment.status] || 0) + 1;
        return acc;
      },
      {},
    );

    const methodBreakdown = stat.paymentsByStatus.reduce(
      (acc: any, payment: any) => {
        acc[payment.method] = (acc[payment.method] || 0) + 1;
        return acc;
      },
      {},
    );

    return {
      totalPayments: stat.totalPayments,
      totalRevenue: stat.totalRevenue,
      avgPaymentAmount: stat.avgPaymentAmount,
      paymentsByStatus: statusBreakdown,
      paymentsByMethod: methodBreakdown,
    };
  }

  private async getNotificationStats(
    filter: any,
    dateFilter: any,
  ): Promise<any> {
    const matchStage = { ...filter, ...dateFilter };

    const stats = await this.notificationModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalNotifications: { $sum: 1 },
          notificationsByType: {
            $push: {
              type: '$type',
              status: '$status',
              priority: '$priority',
            },
          },
          unreadNotifications: {
            $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] },
          },
        },
      },
    ]);

    if (stats.length === 0) {
      return {
        totalNotifications: 0,
        notificationsByType: {},
        notificationsByStatus: {},
        notificationsByPriority: {},
        unreadNotifications: 0,
      };
    }

    const stat = stats[0];
    const typeBreakdown = stat.notificationsByType.reduce(
      (acc: any, notification: any) => {
        acc[notification.type] = (acc[notification.type] || 0) + 1;
        return acc;
      },
      {},
    );

    const statusBreakdown = stat.notificationsByType.reduce(
      (acc: any, notification: any) => {
        acc[notification.status] = (acc[notification.status] || 0) + 1;
        return acc;
      },
      {},
    );

    const priorityBreakdown = stat.notificationsByType.reduce(
      (acc: any, notification: any) => {
        acc[notification.priority] = (acc[notification.priority] || 0) + 1;
        return acc;
      },
      {},
    );

    return {
      totalNotifications: stat.totalNotifications,
      notificationsByType: typeBreakdown,
      notificationsByStatus: statusBreakdown,
      notificationsByPriority: priorityBreakdown,
      unreadNotifications: stat.unreadNotifications,
    };
  }

  async getTrends(vendorId?: string, period: string = '30d'): Promise<any> {
    try {
      const endDate = new Date();
      const startDate = new Date();

      switch (period) {
        case '7d':
          startDate.setDate(endDate.getDate() - 7);
          break;
        case '30d':
          startDate.setDate(endDate.getDate() - 30);
          break;
        case '90d':
          startDate.setDate(endDate.getDate() - 90);
          break;
        case '1y':
          startDate.setFullYear(endDate.getFullYear() - 1);
          break;
        default:
          startDate.setDate(endDate.getDate() - 30);
      }

      const filter: any = { createdAt: { $gte: startDate, $lte: endDate } };
      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      const [orderTrends, paymentTrends, forecastTrends] = await Promise.all([
        this.getOrderTrends(filter, startDate, endDate),
        this.getPaymentTrends(filter, startDate, endDate),
        this.getForecastTrends(filter, startDate, endDate),
      ]);

      return {
        period,
        startDate,
        endDate,
        orders: orderTrends,
        payments: paymentTrends,
        forecasts: forecastTrends,
      };
    } catch (error) {
      this.logger.error(`Error getting trends: ${error.message}`);
      throw new BadRequestException('Failed to retrieve trend data');
    }
  }

  private async getOrderTrends(
    filter: any,
    _startDate: Date,
    _endDate: Date,
  ): Promise<any> {
    const dailyStats = await this.orderModel.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return {
      daily: dailyStats,
      totalOrders: dailyStats.reduce(
        (sum: number, day: any) => sum + day.count,
        0,
      ),
      totalAmount: dailyStats.reduce(
        (sum: number, day: any) => sum + day.totalAmount,
        0,
      ),
    };
  }

  private async getPaymentTrends(
    filter: any,
    _startDate: Date,
    _endDate: Date,
  ): Promise<any> {
    const dailyStats = await this.paymentModel.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
          totalAmount: { $sum: '$amount' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return {
      daily: dailyStats,
      totalPayments: dailyStats.reduce(
        (sum: number, day: any) => sum + day.count,
        0,
      ),
      totalAmount: dailyStats.reduce(
        (sum: number, day: any) => sum + day.totalAmount,
        0,
      ),
    };
  }

  private async getForecastTrends(
    filter: any,
    _startDate: Date,
    _endDate: Date,
  ): Promise<any> {
    const dailyStats = await this.forecastModel.aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
          avgConfidence: { $avg: '$confidenceLevel' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return {
      daily: dailyStats,
      totalForecasts: dailyStats.reduce(
        (sum: number, day: any) => sum + day.count,
        0,
      ),
      avgConfidence:
        dailyStats.reduce(
          (sum: number, day: any) => sum + day.avgConfidence,
          0,
        ) / dailyStats.length,
    };
  }

  async getKPIReport(vendorId?: string): Promise<any> {
    try {
      const now = new Date();
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const [currentMonth, lastMonthData] = await Promise.all([
        this.getDashboardStats(vendorId, thisMonth, now),
        this.getDashboardStats(vendorId, lastMonth, thisMonth),
      ]);

      const kpis = {
        orders: {
          current: currentMonth.orders.totalOrders,
          previous: lastMonthData.orders.totalOrders,
          change: this.calculateChange(
            currentMonth.orders.totalOrders,
            lastMonthData.orders.totalOrders,
          ),
        },
        revenue: {
          current: currentMonth.payments.totalRevenue,
          previous: lastMonthData.payments.totalRevenue,
          change: this.calculateChange(
            currentMonth.payments.totalRevenue,
            lastMonthData.payments.totalRevenue,
          ),
        },
        suppliers: {
          current: currentMonth.suppliers.totalSuppliers,
          previous: lastMonthData.suppliers.totalSuppliers,
          change: this.calculateChange(
            currentMonth.suppliers.totalSuppliers,
            lastMonthData.suppliers.totalSuppliers,
          ),
        },
        forecasts: {
          current: currentMonth.forecasts.totalForecasts,
          previous: lastMonthData.forecasts.totalForecasts,
          change: this.calculateChange(
            currentMonth.forecasts.totalForecasts,
            lastMonthData.forecasts.totalForecasts,
          ),
        },
      };

      return kpis;
    } catch (error) {
      this.logger.error(`Error getting KPI report: ${error.message}`);
      throw new BadRequestException('Failed to retrieve KPI report');
    }
  }

  private calculateChange(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous) * 100;
  }
}

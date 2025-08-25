import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantGuard } from '../auth/guards/tenant.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('analytics')
@Controller('analytics')
@UseGuards(JwtAuthGuard, TenantGuard, RolesGuard)
@ApiBearerAuth()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get comprehensive dashboard statistics' })
  @ApiResponse({
    status: 200,
    description: 'Dashboard statistics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getDashboardStats(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService.getDashboardStats(vendorId, start, end);
  }

  @Get('trends')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get trend data for various metrics' })
  @ApiResponse({
    status: 200,
    description: 'Trend data retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'period',
    required: false,
    description: 'Time period (7d, 30d, 90d, 1y)',
  })
  getTrends(
    @Query('vendorId') vendorId?: string,
    @Query('period') period: string = '30d',
  ) {
    return this.analyticsService.getTrends(vendorId, period);
  }

  @Get('kpi')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get KPI report with month-over-month changes' })
  @ApiResponse({
    status: 200,
    description: 'KPI report retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  getKPIReport(@Query('vendorId') vendorId?: string) {
    return this.analyticsService.getKPIReport(vendorId);
  }

  @Get('orders')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get order-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Order analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getOrderAnalytics(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService
      .getDashboardStats(vendorId, start, end)
      .then((stats) => stats.orders);
  }

  @Get('payments')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get payment-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Payment analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getPaymentAnalytics(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService
      .getDashboardStats(vendorId, start, end)
      .then((stats) => stats.payments);
  }

  @Get('suppliers')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get supplier-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Supplier analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getSupplierAnalytics(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService
      .getDashboardStats(vendorId, start, end)
      .then((stats) => stats.suppliers);
  }

  @Get('forecasts')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get forecast-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Forecast analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getForecastAnalytics(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService
      .getDashboardStats(vendorId, start, end)
      .then((stats) => stats.forecasts);
  }

  @Get('notifications')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.VENDOR, UserRole.STAFF)
  @ApiOperation({ summary: 'Get notification-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Notification analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for filtering (ISO string)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for filtering (ISO string)',
  })
  getNotificationAnalytics(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService
      .getDashboardStats(vendorId, start, end)
      .then((stats) => stats.notifications);
  }
}

import { Controller, Get, UseGuards, Query } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/schemas/user.schema';
import { AnalyticsService } from './analytics.service';

@ApiTags('analytics')
@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get comprehensive dashboard statistics' })
  @ApiResponse({
    status: 200,
    description: 'Dashboard statistics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getDashboardStats(
    @Query('vendorId') vendorId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    return this.analyticsService.getDashboardStats(vendorId, start, end);
  }

  @Get('orders')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get order-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Order analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getOrderAnalytics(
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
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get payment-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Payment analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getPaymentAnalytics(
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
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get supplier-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Supplier analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getSupplierAnalytics(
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
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get forecast-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Forecast analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getForecastAnalytics(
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
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get notification-specific analytics' })
  @ApiResponse({
    status: 200,
    description: 'Notification analytics retrieved successfully',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Vendor ID for filtering',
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
  async getNotificationAnalytics(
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

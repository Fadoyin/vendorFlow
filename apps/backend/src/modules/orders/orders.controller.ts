import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  HttpStatus,
  HttpCode,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { OrderStatus } from '../../common/schemas/order.schema';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('Orders')
@Controller('orders')
// @UseGuards(JwtAuthGuard, RolesGuard) // Temporarily disabled for debugging
@ApiBearerAuth()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({
    status: 201,
    description: 'Order created successfully',
    schema: {
      example: {
        _id: '507f1f77bcf86cd799439011',
        orderNumber: 'ORD-2024-001',
        status: 'placed',
        totalAmount: 1500.0,
        items: [],
        createdAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 400, description: 'Bad request - Invalid order data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async create(@Body() createOrderDto: CreateOrderDto, @Request() req: any) {
    // Temporarily use a default user ID when authentication is disabled
    const userId = req.user?.id || '66b5f5e1c45e123456789013'; // Default user ID for debugging
    return this.ordersService.create(createOrderDto, userId);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get all orders with pagination and filtering' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page (default: 10)',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: OrderStatus,
    description: 'Filter by order status',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiQuery({
    name: 'supplierId',
    required: false,
    description: 'Filter by supplier ID',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Filter orders from date (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'Filter orders to date (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'priority',
    required: false,
    description: 'Filter by priority (low, medium, high, urgent)',
  })
  @ApiResponse({
    status: 200,
    description: 'Orders retrieved successfully',
    schema: {
      example: {
        orders: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('status') status?: OrderStatus,
    @Query('vendorId') vendorId?: string,
    @Query('supplierId') supplierId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('priority') priority?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    return this.ordersService.findAll({
      page: pageNum,
      limit: limitNum,
      status,
      vendorId,
      supplierId,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      priority,
    });
  }

  @Get('stats')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get order statistics and analytics' })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Start date for stats (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'End date for stats (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter stats by vendor ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Order statistics retrieved successfully',
    schema: {
      example: {
        totalOrders: 150,
        totalRevenue: 45000.0,
        averageOrderValue: 300.0,
        ordersByStatus: {
          placed: 25,
          confirmed: 30,
          dispatched: 20,
          enroute: 15,
          arrived: 50,
          rejected: 5,
          cancelled: 5,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async getOrderStats() {
    return this.ordersService.getOrderStats();
  }

  @Get('vendor/:vendorId')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get all orders for a specific vendor' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page (default: 10)',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: OrderStatus,
    description: 'Filter by order status',
  })
  @ApiResponse({
    status: 200,
    description: 'Vendor orders retrieved successfully',
    schema: {
      example: {
        orders: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  async getOrdersByVendor(@Param('vendorId') vendorId: string) {
    return this.ordersService.getOrdersByVendor(vendorId);
  }

  @Get('supplier/:supplierId')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get all orders for a specific supplier' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page (default: 10)',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: OrderStatus,
    description: 'Filter by order status',
  })
  @ApiResponse({
    status: 200,
    description: 'Supplier orders retrieved successfully',
    schema: {
      example: {
        orders: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Supplier not found' })
  async getOrdersBySupplier(@Param('supplierId') supplierId: string) {
    return this.ordersService.getOrdersBySupplier(supplierId);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get a specific order by ID' })
  @ApiResponse({
    status: 200,
    description: 'Order retrieved successfully',
    schema: {
      example: {
        _id: '507f1f77bcf86cd799439011',
        orderNumber: 'ORD-2024-001',
        status: 'placed',
        totalAmount: 1500.0,
        items: [],
        createdAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Get('id/:orderId')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Get a specific order by order ID' })
  @ApiResponse({
    status: 200,
    description: 'Order retrieved successfully',
    schema: {
      example: {
        _id: '507f1f77bcf86cd799439011',
        orderId: 'ORD-2024-001',
        status: 'placed',
        totalAmount: 1500.0,
        items: [],
        createdAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async findByOrderId(@Param('orderId') orderId: string) {
    return this.ordersService.findByOrderId(orderId);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update an existing order' })
  @ApiResponse({
    status: 200,
    description: 'Order updated successfully',
    schema: {
      example: {
        _id: '507f1f77bcf86cd799439011',
        orderNumber: 'ORD-2024-001',
        status: 'confirmed',
        totalAmount: 1500.0,
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid update data',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async update(
    @Param('id') id: string,
    @Body() updateOrderDto: UpdateOrderDto,
    @Request() req: any,
  ) {
    return this.ordersService.update(id, updateOrderDto, req.user.id);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Update order status with workflow validation' })
  @ApiResponse({
    status: 200,
    description: 'Order status updated successfully',
    schema: {
      example: {
        _id: '507f1f77bcf86cd799439011',
        orderNumber: 'ORD-2024-001',
        status: 'confirmed',
        statusHistory: [],
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid status transition',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async updateStatus(
    @Param('id') id: string,
    @Body('status') status: OrderStatus,
    @Request() req: any,
    @Body('notes') notes?: string,
  ) {
    const userId = req.user?.userId || '66b5f5e1c45e123456789012'; // Default user ID for now
    return this.ordersService.updateStatus(id, status, userId, notes);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary:
      'Delete an order (soft delete for orders with history, hard delete for new orders)',
  })
  @ApiResponse({ status: 204, description: 'Order deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async remove(@Param('id') id: string) {
    return this.ordersService.remove(id);
  }
}

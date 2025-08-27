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
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { CreatePaymentTransactionDto } from './dto/create-payment-transaction.dto';
import { UpdatePaymentTransactionDto } from './dto/update-payment-transaction.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import {
  SubscriptionStatus,
  SubscriptionPlan,
  Subscription,
} from './schemas/subscription.schema';
import {
  PaymentStatus,
  PaymentMethod,
  PaymentType,
  PaymentTransaction,
} from './schemas/payment-transaction.schema';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('Payments')
@Controller('payments')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  // ==================== SUBSCRIPTION ENDPOINTS ====================

  @Post('subscriptions')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Create a new subscription' })
  @ApiResponse({
    status: 201,
    description: 'Subscription created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid subscription data',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async createSubscription(
    @Body() createSubscriptionDto: CreateSubscriptionDto,
  ) {
    return this.paymentsService.createSubscription(createSubscriptionDto);
  }

  @Get('subscriptions')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({
    summary: 'Get all subscriptions with pagination and filtering',
  })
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
    enum: SubscriptionStatus,
    description: 'Filter by subscription status',
  })
  @ApiQuery({
    name: 'plan',
    required: false,
    enum: SubscriptionPlan,
    description: 'Filter by subscription plan',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscriptions retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async findAllSubscriptions(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('status') status?: SubscriptionStatus,
    @Query('plan') plan?: SubscriptionPlan,
    @Query('vendorId') vendorId?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    return this.paymentsService.findAllSubscriptions({
      page: pageNum,
      limit: limitNum,
      status,
      plan,
      vendorId,
    });
  }

  @Get('subscriptions/stats')
  @Roles(UserRole.ADMIN, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get subscription statistics and analytics' })
  @ApiResponse({
    status: 200,
    description: 'Subscription statistics retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async getSubscriptionStats() {
    return this.paymentsService.getSubscriptionStats();
  }

  @Get('subscriptions/:id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get a specific subscription by ID' })
  @ApiResponse({
    status: 200,
    description: 'Subscription retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  async findSubscriptionById(@Param('id') id: string) {
    return this.paymentsService.findSubscriptionById(id);
  }

  @Patch('subscriptions/:id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Update an existing subscription' })
  @ApiResponse({
    status: 200,
    description: 'Subscription updated successfully',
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
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  async updateSubscription(
    @Param('id') id: string,
    @Body() updateSubscriptionDto: UpdateSubscriptionDto,
  ) {
    return this.paymentsService.updateSubscription(id, updateSubscriptionDto);
  }

  @Post('subscriptions/:id/cancel')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Cancel an existing subscription' })
  @ApiResponse({
    status: 200,
    description: 'Subscription cancelled successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - invalid subscription data',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing JWT token',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  async cancelSubscription(
    @Param('id') id: string,
    @Request() req: any,
  ): Promise<{ message: string }> {
    // Update subscription status to cancelled
    await this.paymentsService.updateSubscription(id, { status: SubscriptionStatus.CANCELLED });
    return { message: 'Subscription cancelled successfully' };
  }

  @Delete('subscriptions/:id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Delete an existing subscription' })
  @ApiResponse({
    status: 200,
    description: 'Subscription deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Subscription not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid or missing JWT token',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - insufficient permissions',
  })
  @HttpCode(HttpStatus.OK)
  async deleteSubscription(
    @Param('id') id: string,
    @Request() req: any,
  ): Promise<{ message: string }> {
    await this.paymentsService.removeSubscription(id);
    return { message: 'Subscription deleted successfully' };
  }

  // ==================== PAYMENT TRANSACTION ENDPOINTS ====================

  @Post('transactions')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Create a new payment transaction' })
  @ApiResponse({
    status: 201,
    description: 'Payment transaction created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Invalid transaction data',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async createPaymentTransaction(
    @Body() createPaymentTransactionDto: CreatePaymentTransactionDto,
  ) {
    return this.paymentsService.createPaymentTransaction(
      createPaymentTransactionDto,
    );
  }

  @Get('transactions')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({
    summary: 'Get all payment transactions with pagination and filtering',
  })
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
    enum: PaymentStatus,
    description: 'Filter by payment status',
  })
  @ApiQuery({
    name: 'paymentType',
    required: false,
    enum: PaymentType,
    description: 'Filter by payment type',
  })
  @ApiQuery({
    name: 'vendorId',
    required: false,
    description: 'Filter by vendor ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Payment transactions retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async findAllPaymentTransactions(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('status') status?: PaymentStatus,
    @Query('paymentType') paymentType?: PaymentType,
    @Query('vendorId') vendorId?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    return this.paymentsService.findAllPaymentTransactions({
      page: pageNum,
      limit: limitNum,
      status,
      paymentType,
      vendorId,
    });
  }

  @Get('transactions/stats')
  @Roles(UserRole.ADMIN, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get payment transaction statistics and analytics' })
  @ApiResponse({
    status: 200,
    description: 'Payment statistics retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  async getPaymentStats() {
    return this.paymentsService.getPaymentStats();
  }

  @Get('transactions/:id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Get a specific payment transaction by ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment transaction retrieved successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Payment transaction not found' })
  async findPaymentTransactionById(@Param('id') id: string) {
    return this.paymentsService.findPaymentTransactionById(id);
  }

  @Patch('transactions/:id')
  @Roles(UserRole.ADMIN, UserRole.VENDOR, UserRole.SUPPLIER)
  @ApiOperation({ summary: 'Update an existing payment transaction' })
  @ApiResponse({
    status: 200,
    description: 'Payment transaction updated successfully',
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
  @ApiResponse({ status: 404, description: 'Payment transaction not found' })
  async updatePaymentTransaction(
    @Param('id') id: string,
    @Body() updatePaymentTransactionDto: UpdatePaymentTransactionDto,
  ) {
    return this.paymentsService.updatePaymentTransaction(
      id,
      updatePaymentTransactionDto,
    );
  }

  @Delete('transactions/:id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a payment transaction' })
  @ApiResponse({
    status: 204,
    description: 'Payment transaction deleted successfully',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({
    status: 400,
    description: 'Bad request - Cannot delete successful transactions',
  })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - Insufficient permissions',
  })
  @ApiResponse({ status: 404, description: 'Payment transaction not found' })
  async removePaymentTransaction(@Param('id') id: string) {
    return this.paymentsService.removePaymentTransaction(id);
  }
}

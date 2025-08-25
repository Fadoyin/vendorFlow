import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Subscription,
  SubscriptionStatus,
  SubscriptionPlan,
} from './schemas/subscription.schema';
import {
  PaymentTransaction,
  PaymentStatus,
  PaymentMethod,
  PaymentType,
} from './schemas/payment-transaction.schema';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { CreatePaymentTransactionDto } from './dto/create-payment-transaction.dto';
import { UpdatePaymentTransactionDto } from './dto/update-payment-transaction.dto';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<Subscription>,
    @InjectModel(PaymentTransaction.name)
    private paymentTransactionModel: Model<PaymentTransaction>,
  ) {}

  // Basic subscription methods
  async createSubscription(
    createSubscriptionDto: CreateSubscriptionDto,
  ): Promise<Subscription> {
    try {
      const subscriptionData = {
        ...createSubscriptionDto,
        vendorId: new Types.ObjectId(createSubscriptionDto.vendorId),
        status: createSubscriptionDto.status || SubscriptionStatus.PENDING,
        totalBilled: 0,
        totalPaid: 0,
        outstandingAmount: 0,
        isActive: true,
        autoRenew:
          createSubscriptionDto.autoRenew !== undefined
            ? createSubscriptionDto.autoRenew
            : true,
      };

      const createdSubscription = new this.subscriptionModel(subscriptionData);
      const savedSubscription = await createdSubscription.save();

      this.logger.log(
        `Subscription created successfully for vendor: ${savedSubscription.vendorId}`,
      );
      return savedSubscription;
    } catch (error) {
      this.logger.error(`Error creating subscription: ${error.message}`);
      throw error;
    }
  }

  async findAllSubscriptions(query: any = {}): Promise<Subscription[]> {
    try {
      const { page = 1, limit = 10, status, plan, vendorId } = query;
      const filter: any = {};

      if (status) filter.status = status;
      if (plan) filter.plan = plan;
      if (vendorId) filter.vendorId = new Types.ObjectId(vendorId);

      const subscriptions = await this.subscriptionModel
        .find(filter)
        .populate('vendorId', 'companyName vendorCode')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

      return subscriptions;
    } catch (error) {
      this.logger.error(`Error retrieving subscriptions: ${error.message}`);
      throw error;
    }
  }

  async findSubscriptionById(id: string): Promise<Subscription> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid subscription ID format');
      }

      const subscription = await this.subscriptionModel
        .findById(id)
        .populate('vendorId', 'companyName vendorCode')
        .exec();

      if (!subscription) {
        throw new NotFoundException(`Subscription with ID ${id} not found`);
      }

      return subscription;
    } catch (error) {
      this.logger.error(
        `Error retrieving subscription ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  async updateSubscription(
    id: string,
    updateSubscriptionDto: UpdateSubscriptionDto,
  ): Promise<Subscription> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid subscription ID format');
      }

      const updatedSubscription = await this.subscriptionModel
        .findByIdAndUpdate(id, updateSubscriptionDto, {
          new: true,
          runValidators: true,
        })
        .populate('vendorId', 'companyName vendorCode')
        .exec();

      if (!updatedSubscription) {
        throw new NotFoundException(`Subscription with ID ${id} not found`);
      }

      return updatedSubscription;
    } catch (error) {
      this.logger.error(`Error updating subscription ${id}: ${error.message}`);
      throw error;
    }
  }

  async removeSubscription(id: string): Promise<void> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid subscription ID format');
      }

      await this.subscriptionModel.findByIdAndDelete(id).exec();
      this.logger.log(`Subscription removed successfully: ${id}`);
    } catch (error) {
      this.logger.error(`Error removing subscription ${id}: ${error.message}`);
      throw error;
    }
  }

  // Basic payment transaction methods
  async createPaymentTransaction(
    createPaymentTransactionDto: CreatePaymentTransactionDto,
  ): Promise<PaymentTransaction> {
    try {
      const transactionData = {
        ...createPaymentTransactionDto,
        vendorId: new Types.ObjectId(createPaymentTransactionDto.vendorId),
        subscriptionId: createPaymentTransactionDto.subscriptionId
          ? new Types.ObjectId(createPaymentTransactionDto.subscriptionId)
          : undefined,
        status: createPaymentTransactionDto.status || PaymentStatus.PENDING,
        isActive: true,
      };

      const createdTransaction = new this.paymentTransactionModel(
        transactionData,
      );
      const savedTransaction = await createdTransaction.save();

      this.logger.log(
        `Payment transaction created successfully: ${savedTransaction.transactionId}`,
      );
      return savedTransaction;
    } catch (error) {
      this.logger.error(`Error creating payment transaction: ${error.message}`);
      throw error;
    }
  }

  async findAllPaymentTransactions(
    query: any = {},
  ): Promise<PaymentTransaction[]> {
    try {
      const { page = 1, limit = 10, status, paymentType, vendorId } = query;
      const filter: any = {};

      if (status) filter.status = status;
      if (paymentType) filter.paymentType = paymentType;
      if (vendorId) filter.vendorId = new Types.ObjectId(vendorId);

      const transactions = await this.paymentTransactionModel
        .find(filter)
        .populate('vendorId', 'companyName vendorCode')
        .populate('subscriptionId', 'plan status')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

      return transactions;
    } catch (error) {
      this.logger.error(
        `Error retrieving payment transactions: ${error.message}`,
      );
      throw error;
    }
  }

  async findPaymentTransactionById(id: string): Promise<PaymentTransaction> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid payment transaction ID format');
      }

      const transaction = await this.paymentTransactionModel
        .findById(id)
        .populate('vendorId', 'companyName vendorCode')
        .populate('subscriptionId', 'plan status')
        .exec();

      if (!transaction) {
        throw new NotFoundException(
          `Payment transaction with ID ${id} not found`,
        );
      }

      return transaction;
    } catch (error) {
      this.logger.error(
        `Error retrieving payment transaction ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  async updatePaymentTransaction(
    id: string,
    updatePaymentTransactionDto: UpdatePaymentTransactionDto,
  ): Promise<PaymentTransaction> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid payment transaction ID format');
      }

      const updatedTransaction = await this.paymentTransactionModel
        .findByIdAndUpdate(id, updatePaymentTransactionDto, {
          new: true,
          runValidators: true,
        })
        .populate('vendorId', 'companyName vendorCode')
        .populate('subscriptionId', 'plan status')
        .exec();

      if (!updatedTransaction) {
        throw new NotFoundException(
          `Payment transaction with ID ${id} not found`,
        );
      }

      return updatedTransaction;
    } catch (error) {
      this.logger.error(
        `Error updating payment transaction ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  async removePaymentTransaction(id: string): Promise<void> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid payment transaction ID format');
      }

      await this.paymentTransactionModel.findByIdAndDelete(id).exec();
      this.logger.log(`Payment transaction removed successfully: ${id}`);
    } catch (error) {
      this.logger.error(
        `Error removing payment transaction ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  // Analytics methods
  async getSubscriptionStats(): Promise<any> {
    try {
      const stats = await this.subscriptionModel.aggregate([
        {
          $group: {
            _id: null,
            totalSubscriptions: { $sum: 1 },
            activeSubscriptions: {
              $sum: {
                $cond: [{ $eq: ['$status', SubscriptionStatus.ACTIVE] }, 1, 0],
              },
            },
            totalRevenue: { $sum: '$monthlyPrice' },
            averagePrice: { $avg: '$monthlyPrice' },
          },
        },
      ]);

      return (
        stats[0] || {
          totalSubscriptions: 0,
          activeSubscriptions: 0,
          totalRevenue: 0,
          averagePrice: 0,
        }
      );
    } catch (error) {
      this.logger.error(
        `Error retrieving subscription stats: ${error.message}`,
      );
      throw error;
    }
  }

  async getPaymentStats(): Promise<any> {
    try {
      const stats = await this.paymentTransactionModel.aggregate([
        {
          $group: {
            _id: null,
            totalTransactions: { $sum: 1 },
            successfulTransactions: {
              $sum: {
                $cond: [{ $eq: ['$status', PaymentStatus.SUCCEEDED] }, 1, 0],
              },
            },
            totalAmount: { $sum: '$amount' },
            averageAmount: { $avg: '$amount' },
          },
        },
      ]);

      return (
        stats[0] || {
          totalTransactions: 0,
          successfulTransactions: 0,
          totalAmount: 0,
          averageAmount: 0,
        }
      );
    } catch (error) {
      this.logger.error(`Error retrieving payment stats: ${error.message}`);
      throw error;
    }
  }
}

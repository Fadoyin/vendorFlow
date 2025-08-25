import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { Order, OrderSchema } from '@/common/schemas/order.schema';
import { Supplier, SupplierSchema } from '@/common/schemas/supplier.schema';
import {
  Forecast,
  ForecastSchema,
} from '../forecasting/schemas/forecast.schema';
import {
  PaymentTransaction,
  PaymentTransactionSchema,
} from '../payments/schemas/payment-transaction.schema';
import {
  Notification,
  NotificationSchema,
} from '../notifications/schemas/notification.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Order.name, schema: OrderSchema },
      { name: Supplier.name, schema: SupplierSchema },
      { name: Forecast.name, schema: ForecastSchema },
      { name: PaymentTransaction.name, schema: PaymentTransactionSchema },
      { name: Notification.name, schema: NotificationSchema },
    ]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerModule } from '@nestjs/throttler';
import { TerminusModule } from '@nestjs/terminus';

// Core modules
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { VendorsModule } from './modules/vendors/vendors.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { PurchaseOrdersModule } from './modules/purchase-orders/purchase-orders.module';
import { ForecastsModule } from './modules/forecasts/forecasts.module';
import { HealthModule } from './modules/health/health.module';

// Common modules
import { DatabaseModule } from './common/database/database.module';
import { RedisModule } from './common/redis/redis.module';
import { AwsModule } from './common/aws/aws.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }),
      inject: [ConfigService],
    }),

    // Rate limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        ttl: configService.get<number>('RATE_LIMIT_WINDOW_MS', 900000),
        limit: configService.get<number>('RATE_LIMIT_MAX_REQUESTS', 100),
      }),
      inject: [ConfigService],
    }),

    // Health checks
    TerminusModule,

    // Common modules
    DatabaseModule,
    RedisModule,
    AwsModule,

    // Feature modules
    AuthModule,
    UsersModule,
    VendorsModule,
    InventoryModule,
    PurchaseOrdersModule,
    ForecastsModule,
    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

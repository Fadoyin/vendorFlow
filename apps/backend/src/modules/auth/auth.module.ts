import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { Tenant, TenantSchema } from '../../common/schemas/tenant.schema';

@Module({
  imports: [
    PassportModule,
    UsersModule,
    MongooseModule.forFeature([
      { name: Tenant.name, schema: TenantSchema },
    ]),
    JwtModule.register({
      secret: 'fallback-secret-key-for-development',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtModule, JwtStrategy],
})
export class AuthModule {}

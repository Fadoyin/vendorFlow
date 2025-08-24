import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
      issuer: configService.get<string>('COGNITO_USER_POOL_ID'),
      audience: configService.get<string>('COGNITO_CLIENT_ID'),
    });
  }

  async validate(payload: any) {
    try {
      // Verify the user exists in our database
      const user = await this.usersService.findById(payload.sub);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Verify tenant access
      if (!user.tenantId) {
        throw new UnauthorizedException('Invalid tenant access');
      }

      // Return user object with tenant context
      return {
        userId: user._id,
        email: user.email,
        tenantId: user.tenantId,
        role: user.role,
        permissions: user.permissions,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}

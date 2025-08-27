import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { User, UserRole, UserStatus } from '../../common/schemas/user.schema';
import { Tenant } from '../../common/schemas/tenant.schema';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Tenant.name) private tenantModel: Model<Tenant>,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.userModel.findOne({ email: email.toLowerCase() });

    if (user && (await bcrypt.compare(password, user.password))) {
      const { password: _password, ...result } = user.toObject();
      return result;
    }
    return null;
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.userModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is active
    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Account is not active');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    await this.userModel.updateOne(
      { _id: user._id },
      { lastLoginAt: new Date() },
    );

    // Generate JWT token
    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      tenantId: user.tenantId?.toString(),
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        status: user.status,
        tenantId: user.tenantId,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const { 
      email, 
      password, 
      firstName, 
      lastName, 
      role, 
      companyName,
      phone,
      address,
      city,
      state,
      zipCode,
      country
    } = registerDto;

    // Check if user already exists
    const existingUser = await this.userModel.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Create tenant first
    const tenant = new this.tenantModel({
      name: companyName,
      subdomain: companyName.toLowerCase().replace(/[^a-z0-9]/g, ''),
      domain: `${companyName.toLowerCase().replace(/[^a-z0-9]/g, '')}.vendormgmt.com`,
      companyName: companyName,
      contactInfo: {
        name: `${firstName} ${lastName}`,
        email: email.toLowerCase(),
        phone: phone || '',
        address: {
          street: address || '',
          city: city || '',
          state: state || '',
          zipCode: zipCode || '',
          country: country || '',
        },
      },
    });

    const savedTenant = await tenant.save();

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user with the tenant ID
    const newUser = new this.userModel({
      email: email.toLowerCase(),
      password: hashedPassword,
      firstName,
      lastName,
      role: role || UserRole.VENDOR, // First user becomes vendor by default
      status: UserStatus.ACTIVE, // First user is active by default
      tenantId: savedTenant._id,
      emailVerified: false,
      permissions: [],
      phone: phone || '',
      jobTitle: 'Owner',
      department: 'Management',
    });

    const savedUser = await newUser.save();

    // Generate JWT token for immediate login
    const payload: JwtPayload = {
      sub: savedUser._id.toString(),
      email: savedUser.email,
      role: savedUser.role,
      tenantId: savedUser.tenantId?.toString(),
    };

    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user: {
        id: savedUser._id,
        email: savedUser.email,
        firstName: savedUser.firstName,
        lastName: savedUser.lastName,
        role: savedUser.role,
        status: savedUser.status,
        tenantId: savedUser.tenantId,
        companyName: companyName,
      },
      message: 'User registered successfully. Welcome to your new tenant!',
    };
  }

  async refreshToken(userId: string) {
    const user = await this.userModel.findById(userId);
    if (!user || user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('User not found or inactive');
    }

    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      tenantId: user.tenantId?.toString(),
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password,
    );
    if (!isCurrentPasswordValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    // Hash new password
    const saltRounds = 12;
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    await this.userModel.updateOne(
      { _id: user._id },
      { password: hashedNewPassword },
    );

    return { message: 'Password changed successfully' };
  }

  async requestPasswordReset(email: string) {
    const user = await this.userModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Don't reveal if user exists or not for security
      return {
        message:
          'If an account with that email exists, a password reset link has been sent.',
      };
    }

    // Generate reset token
    const resetToken =
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15);
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    // Save reset token
    await this.userModel.updateOne(
      { _id: user._id },
      {
        passwordResetToken: resetToken,
        passwordResetExpires: resetTokenExpiry,
      },
    );

    // TODO: Send email with reset link
    // For now, return the token (in production, send via email)
    return {
      message: 'Password reset link sent to your email',
      resetToken: resetToken, // Remove this in production
      resetTokenExpiry: resetTokenExpiry,
    };
  }

  async resetPassword(resetToken: string, newPassword: string) {
    const user = await this.userModel.findOne({
      passwordResetToken: resetToken,
      passwordResetExpires: { $gt: new Date() },
    });

    if (!user) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    // Hash new password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password and clear reset token
    await this.userModel.updateOne(
      { _id: user._id },
      {
        password: hashedPassword,
        passwordResetToken: undefined,
        passwordResetExpires: undefined,
      },
    );

    return { message: 'Password reset successfully' };
  }

  async verifyEmail(verificationToken: string) {
    const user = await this.userModel.findOne({
      emailVerificationToken: verificationToken,
    });
    if (!user) {
      throw new BadRequestException('Invalid verification token');
    }

    await this.userModel.updateOne(
      { _id: user._id },
      {
        emailVerified: true,
        emailVerificationToken: undefined,
        status: UserStatus.ACTIVE,
      },
    );

    return { message: 'Email verified successfully' };
  }

  async getProfile(userId: string) {
    const user = await this.userModel.findById(userId).select('-password');
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }

  async updateProfile(userId: string, updateData: Partial<User>) {
    // Remove sensitive fields that shouldn't be updated
    const { password, email, role, status, ...safeUpdateData } = updateData;

    const updatedUser = await this.userModel
      .findByIdAndUpdate(userId, safeUpdateData, {
        new: true,
        runValidators: true,
      })
      .select('-password');

    if (!updatedUser) {
      throw new UnauthorizedException('User not found');
    }

    return updatedUser;
  }
}

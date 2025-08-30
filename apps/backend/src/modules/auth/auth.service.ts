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

import { User, UserRole, UserStatus } from '../users/schemas/user.schema';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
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
    if (!user.isActive || user.status !== UserStatus.ACTIVE) {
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
      companyName: user.companyName,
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
        companyName: user.companyName,
        status: user.status,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const { email, password, firstName, lastName, companyName, role } =
      registerDto;

    // Check if user already exists
    const existingUser = await this.userModel.findOne({
      email: email.toLowerCase(),
    });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = new this.userModel({
      email: email.toLowerCase(),
      password: hashedPassword,
      firstName,
      lastName,
      companyName,
      role: role || UserRole.VENDOR,
      status: UserStatus.ACTIVE, // Changed from PENDING to ACTIVE for development
      isActive: true,
      emailVerified: false,
      permissions: [],
    });

    const savedUser = await newUser.save();

    // Generate JWT token for immediate login
    const payload: JwtPayload = {
      sub: savedUser._id.toString(),
      email: savedUser.email,
      role: savedUser.role,
      companyName: savedUser.companyName,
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
        companyName: savedUser.companyName,
        status: savedUser.status,
      },
      message: 'User registered successfully. You can now log in.',
    };
  }

  async refreshToken(userId: string) {
    const user = await this.userModel.findById(userId);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      companyName: user.companyName,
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

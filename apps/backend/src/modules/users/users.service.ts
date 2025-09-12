import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserRole } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ConfigService } from '@nestjs/config';
// import { AwsService } from '../../common/aws/aws.service'; // Temporarily disabled
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private configService: ConfigService,
    // private awsService: AwsService, // Temporarily disabled for auth testing
  ) {}

  async create(createUserDto: CreateUserDto, tenantId: string): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userModel.findOne({
      email: createUserDto.email,
      tenantId,
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password if provided
    if (createUserDto.password) {
      const saltRounds = 10;
      createUserDto.password = await bcrypt.hash(
        createUserDto.password,
        saltRounds,
      );
    }

    // Create user with tenant context
    const user = new this.userModel({
      ...createUserDto,
      tenantId: new Types.ObjectId(tenantId),
      isActive: true,
      lastLoginAt: null,
    });

    return user.save();
  }

  async findAll(tenantId: string, query: any = {}): Promise<User[]> {
    const { page = 1, limit = 10, search, role, isActive } = query;

    const filter: any = { tenantId: new Types.ObjectId(tenantId) };

    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (role) filter.role = role;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const skip = (page - 1) * limit;

    return this.userModel
      .find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findById(id: string): Promise<User> {
    const user = await this.userModel.findById(id).select('-password').exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findByEmail(email: string, tenantId: string): Promise<User> {
    const user = await this.userModel.findOne({ email, tenantId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    tenantId: string,
  ): Promise<User> {
    // Verify user belongs to tenant
    const user = await this.userModel.findOne({ _id: id, tenantId: new Types.ObjectId(tenantId) }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Hash password if provided
    if (updateUserDto.password) {
      const saltRounds = 10;
      updateUserDto.password = await bcrypt.hash(
        updateUserDto.password,
        saltRounds,
      );
    }

    // Update user
    const updatedUser = await this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .select('-password')
      .exec();

    return updatedUser;
  }

  async remove(id: string, tenantId: string): Promise<void> {
    // Verify user belongs to tenant
    const user = await this.userModel.findOne({ _id: id, tenantId: new Types.ObjectId(tenantId) }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if user can be deleted (not last admin)
    if (user.role === UserRole.ADMIN) {
      const adminCount = await this.userModel.countDocuments({
        tenantId,
        role: 'Admin',
        isActive: true,
      });

      if (adminCount <= 1) {
        throw new BadRequestException('Cannot delete the last admin user');
      }
    }

    await this.userModel.findByIdAndDelete(id).exec();
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.userModel
      .findByIdAndUpdate(id, {
        lastLoginAt: new Date(),
      })
      .exec();
  }

  async getUsersCount(tenantId: string): Promise<number> {
    return this.userModel.countDocuments({ tenantId, isActive: true });
  }

  async getUsersByRole(tenantId: string, role: string): Promise<User[]> {
    return this.userModel
      .find({ tenantId, role, isActive: true })
      .select('-password')
      .exec();
  }

  async deactivateUser(id: string, tenantId: string): Promise<User> {
    const user = await this.userModel.findOne({ _id: id, tenantId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.userModel
      .findByIdAndUpdate(id, { isActive: false }, { new: true })
      .select('-password')
      .exec();
  }

  async activateUser(id: string, tenantId: string): Promise<User> {
    const user = await this.userModel.findOne({ _id: id, tenantId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.userModel
      .findByIdAndUpdate(id, { isActive: true }, { new: true })
      .select('-password')
      .exec();
  }

  async updateProfilePicture(
    id: string,
    file: Express.Multer.File,
    tenantId: string,
  ): Promise<string> {
    const user = await this.userModel.findOne({ _id: id, tenantId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Upload to S3 - Temporarily disabled for auth testing
    // const key = `users/${tenantId}/${id}/profile-${Date.now()}`;
    // const url = await this.awsService.uploadFile(file, key);
    const url = `https://placeholder-image-url.com/profile-${Date.now()}.jpg`; // Temporary mock

    // Update user profile
    await this.userModel.findByIdAndUpdate(id, {
      profilePicture: url,
    });

    return url;
  }

  async changePassword(
    id: string,
    oldPassword: string,
    newPassword: string,
    tenantId: string,
  ): Promise<void> {
    const user = await this.userModel.findOne({ 
      _id: new Types.ObjectId(id), 
      tenantId: new Types.ObjectId(tenantId) 
    }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Verify old password
    if (!user.password || !(await bcrypt.compare(oldPassword, user.password))) {
      throw new BadRequestException('Invalid old password');
    }

    // Hash new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update password
    await this.userModel.findByIdAndUpdate(id, {
      password: hashedPassword,
      passwordChangedAt: new Date(),
    });
  }

  async resetPassword(email: string, tenantId: string): Promise<void> {
    const user = await this.userModel.findOne({ email, tenantId }).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Generate temporary password
    const tempPassword = Math.random().toString(36).slice(-8);
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(tempPassword, saltRounds);

    // Update password
    await this.userModel.findByIdAndUpdate(user._id, {
      password: hashedPassword,
      passwordChangedAt: new Date(),
      isPasswordTemporary: true,
    });

    // TODO: Send email with temporary password
    // This would integrate with SES or similar service
  }
}

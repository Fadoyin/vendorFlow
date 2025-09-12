import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Vendor } from '../../common/schemas/vendor.schema';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { AwsService } from '../../common/aws/aws.service';

@Injectable()
export class VendorsService {
  private readonly logger = new Logger(VendorsService.name);

  constructor(
    @InjectModel(Vendor.name) private vendorModel: Model<Vendor>,
    private awsService: AwsService,
  ) {}

  async create(
    createVendorDto: CreateVendorDto,
    tenantId: string,
    userId: string,
  ): Promise<Vendor> {
    try {
      // Check if vendor code already exists for this tenant
      const existingVendor = await this.vendorModel.findOne({
        tenantId: new Types.ObjectId(tenantId),
        vendorCode: createVendorDto.vendorCode,
        isDeleted: false,
      });

      if (existingVendor) {
        throw new ConflictException(
          `Vendor with code ${createVendorDto.vendorCode} already exists`,
        );
      }

      const vendor = new this.vendorModel({
        ...createVendorDto,
        tenantId: new Types.ObjectId(tenantId),
        createdBy: new Types.ObjectId(userId),
        updatedBy: new Types.ObjectId(userId),
        establishedDate: createVendorDto.establishedDate
          ? new Date(createVendorDto.establishedDate)
          : undefined,
      });

      const savedVendor = await vendor.save();
      this.logger.log(`Vendor created: ${savedVendor._id}`);

      return savedVendor;
    } catch (error) {
      this.logger.error(`Error creating vendor: ${error.message}`);
      throw error;
    }
  }

  async findAll(
    tenantId: string,
    query: any = {},
  ): Promise<{ vendors: Vendor[]; total: number }> {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        category,
        status,
        sortBy = 'createdAt',
        sortOrder = 'desc',
      } = query;

      const filter: any = {
        isDeleted: false,
      };

      // Filter by tenantId for proper multi-tenancy
      filter.tenantId = new Types.ObjectId(tenantId);

      // Search filter
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { vendorCode: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }

      // Category filter
      if (category) {
        filter.category = category;
      }

      // Status filter
      if (status) {
        filter.status = status;
      }

      // Build sort object
      const sort: any = {};
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

      // Execute query with pagination
      const skip = (page - 1) * limit;

      const [vendors, total] = await Promise.all([
        this.vendorModel
          .find(filter)
          .sort(sort)
          .skip(skip)
          .limit(limit)
          // .populate('primarySupplier', 'name vendorCode') // Temporarily disabled
          .exec(),
        this.vendorModel.countDocuments(filter),
      ]);

      return { vendors, total };
    } catch (error) {
      this.logger.error(`Error finding vendors: ${error.message}`);
      throw error;
    }
  }

  async findOne(id: string, tenantId: string): Promise<Vendor> {
    try {
      const vendor = await this.vendorModel
        .findOne({
          _id: new Types.ObjectId(id),
          tenantId: new Types.ObjectId(tenantId),
          isDeleted: false,
        })
        // Temporarily disabled populate calls that might be causing issues
        // .populate('primarySupplier', 'name vendorCode')
        // .populate('items', 'sku name')
        // .populate('purchaseOrders', 'poNumber status orderDate')
        .exec();

      if (!vendor) {
        throw new NotFoundException(`Vendor with ID ${id} not found`);
      }

      return vendor;
    } catch (error) {
      this.logger.error(`Error finding vendor: ${error.message}`);
      throw error;
    }
  }

  async update(
    id: string,
    updateVendorDto: UpdateVendorDto,
    tenantId: string,
    userId: string,
  ): Promise<Vendor> {
    try {
      const vendor = await this.vendorModel.findOne({
        _id: new Types.ObjectId(id),
        // Temporarily allow both null and specific tenantId for debugging
        $or: [{ tenantId: new Types.ObjectId(tenantId) }, { tenantId: null }],
        isDeleted: false,
      });

      if (!vendor) {
        throw new NotFoundException(`Vendor with ID ${id} not found`);
      }

      // Check if vendor code is being updated and if it conflicts
      if (
        updateVendorDto.vendorCode &&
        updateVendorDto.vendorCode !== vendor.vendorCode
      ) {
        const existingVendor = await this.vendorModel.findOne({
          tenantId: new Types.ObjectId(tenantId),
          vendorCode: updateVendorDto.vendorCode,
          _id: { $ne: new Types.ObjectId(id) },
          isDeleted: false,
        });

        if (existingVendor) {
          throw new ConflictException(
            `Vendor with code ${updateVendorDto.vendorCode} already exists`,
          );
        }
      }

      // Update fields
      const updateData = {
        ...updateVendorDto,
        updatedBy: new Types.ObjectId(userId),
        updatedAt: new Date(),
      };

      // Handle date fields
      if (updateVendorDto.establishedDate) {
        updateData.establishedDate = updateVendorDto.establishedDate;
      }

      const updatedVendor = await this.vendorModel
        .findByIdAndUpdate(id, updateData, { new: true })
        // Temporarily disabled populate call that might be causing issues
        // .populate('primarySupplier', 'name vendorCode')
        .exec();

      this.logger.log(`Vendor updated: ${id}`);
      return updatedVendor;
    } catch (error) {
      this.logger.error(`Error updating vendor: ${error.message}`);
      throw error;
    }
  }

  async remove(id: string, tenantId: string, userId: string): Promise<void> {
    try {
      const vendor = await this.vendorModel.findOne({
        _id: new Types.ObjectId(id),
        // Temporarily allow both null and specific tenantId for debugging
        $or: [{ tenantId: new Types.ObjectId(tenantId) }, { tenantId: null }],
        isDeleted: false,
      });

      if (!vendor) {
        throw new NotFoundException(`Vendor with ID ${id} not found`);
      }

      // Check if vendor has active purchase orders
      if (vendor.purchaseOrders && vendor.purchaseOrders.length > 0) {
        throw new BadRequestException(
          'Cannot delete vendor with active purchase orders',
        );
      }

      // Soft delete
      await this.vendorModel.findByIdAndUpdate(id, {
        isDeleted: true,
        deletedAt: new Date(),
        deletedBy: new Types.ObjectId(userId),
      });

      this.logger.log(`Vendor deleted: ${id}`);
    } catch (error) {
      this.logger.error(`Error deleting vendor: ${error.message}`);
      throw error;
    }
  }

  async uploadDocument(
    id: string,
    file: Express.Multer.File,
    documentData: {
      name: string;
      type: string;
      description?: string;
      expiryDate?: string;
    },
    tenantId: string,
    userId: string,
  ): Promise<Vendor> {
    try {
      // Validate vendor exists before uploading document
      await this.findOne(id, tenantId);

      // Upload file to S3
      const uploadResult = await this.awsService.uploadFile(
        file,
        `vendors/${tenantId}/${id}/documents`,
        {
          vendorId: id,
          documentType: documentData.type,
          uploadedBy: userId,
        },
      );

      // Add document to vendor
      const document = {
        name: documentData.name,
        type: documentData.type,
        s3Key: uploadResult.key,
        description: documentData.description,
        expiryDate: documentData.expiryDate
          ? new Date(documentData.expiryDate)
          : undefined,
        isExpired: documentData.expiryDate
          ? new Date(documentData.expiryDate) < new Date()
          : false,
      };

      const updatedVendor = await this.vendorModel.findByIdAndUpdate(
        id,
        {
          $push: { documents: document },
          updatedBy: new Types.ObjectId(userId),
          updatedAt: new Date(),
        },
        { new: true },
      );

      this.logger.log(`Document uploaded for vendor: ${id}`);
      return updatedVendor;
    } catch (error) {
      this.logger.error(`Error uploading document: ${error.message}`);
      throw error;
    }
  }

  async deleteDocument(
    id: string,
    documentId: string,
    tenantId: string,
    userId: string,
  ): Promise<void> {
    try {
      const vendor = await this.findOne(id, tenantId);

      const document = vendor.documents.find((doc) => doc.name === documentId);
      if (!document) {
        throw new NotFoundException(`Document with ID ${documentId} not found`);
      }

      // Delete from S3
      await this.awsService.deleteFile(document.s3Key);

      // Remove document from vendor
      await this.vendorModel.findByIdAndUpdate(id, {
        $pull: { documents: { _id: documentId } },
        updatedBy: new Types.ObjectId(userId),
        updatedAt: new Date(),
      });

      this.logger.log(`Document deleted for vendor: ${id}`);
    } catch (error) {
      this.logger.error(`Error deleting document: ${error.message}`);
      throw error;
    }
  }

  async updatePerformance(
    id: string,
    performanceData: any,
    tenantId: string,
    userId: string,
  ): Promise<Vendor> {
    try {
      const vendor = await this.findOne(id, tenantId);

      const updatedVendor = await this.vendorModel.findByIdAndUpdate(
        id,
        {
          performance: { ...vendor.performance, ...performanceData },
          updatedBy: new Types.ObjectId(userId),
          updatedAt: new Date(),
        },
        { new: true },
      );

      this.logger.log(`Performance updated for vendor: ${id}`);
      return updatedVendor;
    } catch (error) {
      this.logger.error(`Error updating performance: ${error.message}`);
      throw error;
    }
  }

  async getVendorStats(tenantId: string): Promise<any> {
    try {
      const stats = await this.vendorModel.aggregate([
        {
          $match: {
            tenantId: new Types.ObjectId(tenantId),
            isDeleted: false,
          },
        },
        {
          $group: {
            _id: null,
            totalVendors: { $sum: 1 },
            activeVendors: {
              $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] },
            },
            totalSpend: { $sum: '$performance.totalSpend' },
            avgPerformanceScore: { $avg: '$performance.overallScore' },
          },
        },
      ]);

      const categoryStats = await this.vendorModel.aggregate([
        {
          $match: {
            tenantId: new Types.ObjectId(tenantId),
            isDeleted: false,
          },
        },
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 },
            avgScore: { $avg: '$performance.overallScore' },
          },
        },
        {
          $sort: { count: -1 },
        },
      ]);

      return {
        overview: stats[0] || {
          totalVendors: 0,
          activeVendors: 0,
          totalSpend: 0,
          avgPerformanceScore: 0,
        },
        byCategory: categoryStats,
      };
    } catch (error) {
      this.logger.error(`Error getting vendor stats: ${error.message}`);
      throw error;
    }
  }
}

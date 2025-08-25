import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Forecast } from '../../common/schemas/forecast.schema';
import { CreateForecastDto } from './dto/create-forecast.dto';
import { UpdateForecastDto } from './dto/update-forecast.dto';

@Injectable()
export class ForecastsService {
  private readonly logger = new Logger(ForecastsService.name);

  constructor(
    @InjectModel(Forecast.name) private forecastModel: Model<Forecast>,
  ) {}

  async create(
    createForecastDto: CreateForecastDto,
    tenantId: string,
    userId: string,
  ): Promise<Forecast> {
    try {
      // Generate unique forecast ID
      const forecastId = `FC_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Calculate summary statistics
      const summaryStats = this.calculateSummaryStats(
        createForecastDto.periods,
      );

      const forecast = new this.forecastModel({
        ...createForecastDto,
        forecastId,
        tenantId: new Types.ObjectId(tenantId),
        createdBy: new Types.ObjectId(userId),
        updatedBy: new Types.ObjectId(userId),
        forecastDate: new Date(createForecastDto.forecastDate),
        validFrom: new Date(createForecastDto.validFrom),
        validTo: new Date(createForecastDto.validTo),
        lastTrainingDate: createForecastDto.lastTrainingDate
          ? new Date(createForecastDto.lastTrainingDate)
          : undefined,
        nextTrainingDate: createForecastDto.nextTrainingDate
          ? new Date(createForecastDto.nextTrainingDate)
          : undefined,
        periods: createForecastDto.periods.map((period) => ({
          ...period,
          startDate: new Date(period.startDate),
          endDate: new Date(period.endDate),
        })),
        ...summaryStats,
        status: 'active',
      });

      const savedForecast = await forecast.save();
      this.logger.log(`Forecast created: ${savedForecast._id}`);

      return savedForecast;
    } catch (error) {
      this.logger.error(`Error creating forecast: ${error.message}`);
      throw error;
    }
  }

  async findAll(
    tenantId: string,
    query: any = {},
  ): Promise<{ forecasts: Forecast[]; total: number }> {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        type,
        itemId,
        vendorId,
        status,
        dateFrom,
        dateTo,
        sortBy = 'createdAt',
        sortOrder = 'desc',
      } = query;

      const filter: any = {
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
      };

      // Search filter
      if (search) {
        filter.$or = [
          { forecastId: { $regex: search, $options: 'i' } },
          { itemName: { $regex: search, $options: 'i' } },
          { vendorName: { $regex: search, $options: 'i' } },
        ];
      }

      // Type filter
      if (type) {
        filter.type = type;
      }

      // Item filter
      if (itemId) {
        filter.itemId = new Types.ObjectId(itemId);
      }

      // Vendor filter
      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      // Status filter
      if (status) {
        filter.status = status;
      }

      // Date range filter
      if (dateFrom || dateTo) {
        filter.forecastDate = {};
        if (dateFrom) {
          filter.forecastDate.$gte = new Date(dateFrom);
        }
        if (dateTo) {
          filter.forecastDate.$lte = new Date(dateTo);
        }
      }

      // Build sort object
      const sort: any = {};
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

      // Execute query with pagination
      const skip = (page - 1) * limit;

      const [forecasts, total] = await Promise.all([
        this.forecastModel
          .find(filter)
          .sort(sort)
          .skip(skip)
          .limit(limit)
          .populate('itemId', 'sku name')
          .populate('vendorId', 'name vendorCode')
          .exec(),
        this.forecastModel.countDocuments(filter),
      ]);

      return { forecasts, total };
    } catch (error) {
      this.logger.error(`Error finding forecasts: ${error.message}`);
      throw error;
    }
  }

  async findOne(id: string, tenantId: string): Promise<Forecast> {
    try {
      const forecast = await this.forecastModel
        .findOne({
          _id: new Types.ObjectId(id),
          tenantId: new Types.ObjectId(tenantId),
          isDeleted: false,
        })
        .populate('itemId', 'sku name description')
        .populate('vendorId', 'name vendorCode')
        .exec();

      if (!forecast) {
        throw new NotFoundException(`Forecast with ID ${id} not found`);
      }

      return forecast;
    } catch (error) {
      this.logger.error(`Error finding forecast: ${error.message}`);
      throw error;
    }
  }

  async findByForecastId(
    forecastId: string,
    tenantId: string,
  ): Promise<Forecast> {
    try {
      const forecast = await this.forecastModel
        .findOne({
          forecastId,
          tenantId: new Types.ObjectId(tenantId),
          isDeleted: false,
        })
        .populate('itemId', 'sku name')
        .populate('vendorId', 'name vendorCode')
        .exec();

      if (!forecast) {
        throw new NotFoundException(`Forecast with ID ${forecastId} not found`);
      }

      return forecast;
    } catch (error) {
      this.logger.error(`Error finding forecast by ID: ${error.message}`);
      throw error;
    }
  }

  async update(
    id: string,
    updateForecastDto: any,
    tenantId: string,
    userId: string,
  ): Promise<Forecast> {
    try {
      const forecast = await this.forecastModel.findOne({
        _id: new Types.ObjectId(id),
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
      });

      if (!forecast) {
        throw new NotFoundException(`Forecast with ID ${id} not found`);
      }

      // Recalculate summary statistics if periods are updated
      let summaryStats = {};
      if (updateForecastDto.periods) {
        summaryStats = this.calculateSummaryStats(updateForecastDto.periods);
      }

      // Update fields
      const updateData = {
        ...updateForecastDto,
        ...summaryStats,
        updatedBy: new Types.ObjectId(userId),
        updatedAt: new Date(),
      };

      // Handle date fields
      if (updateForecastDto.forecastDate) {
        updateData.forecastDate = new Date(updateForecastDto.forecastDate);
      }
      if (updateForecastDto.validFrom) {
        updateData.validFrom = new Date(updateForecastDto.validFrom);
      }
      if (updateForecastDto.validTo) {
        updateData.validTo = new Date(updateForecastDto.validTo);
      }
      if (updateForecastDto.lastTrainingDate) {
        updateData.lastTrainingDate = new Date(
          updateForecastDto.lastTrainingDate,
        );
      }
      if (updateForecastDto.nextTrainingDate) {
        updateData.nextTrainingDate = new Date(
          updateForecastDto.nextTrainingDate,
        );
      }

      // Handle periods
      if (updateForecastDto.periods) {
        updateData.periods = updateForecastDto.periods.map((period) => ({
          ...period,
          startDate: new Date(period.startDate),
          endDate: new Date(period.endDate),
        }));
      }

      const updatedForecast = await this.forecastModel
        .findByIdAndUpdate(id, updateData, { new: true })
        .populate('itemId', 'sku name')
        .populate('vendorId', 'name vendorCode')
        .exec();

      this.logger.log(`Forecast updated: ${id}`);
      return updatedForecast;
    } catch (error) {
      this.logger.error(`Error updating forecast: ${error.message}`);
      throw error;
    }
  }

  async remove(id: string, tenantId: string, userId: string): Promise<void> {
    try {
      const forecast = await this.forecastModel.findOne({
        _id: new Types.ObjectId(id),
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
      });

      if (!forecast) {
        throw new NotFoundException(`Forecast with ID ${id} not found`);
      }

      // Soft delete
      await this.forecastModel.findByIdAndUpdate(id, {
        isDeleted: true,
        deletedAt: new Date(),
        deletedBy: new Types.ObjectId(userId),
      });

      this.logger.log(`Forecast deleted: ${id}`);
    } catch (error) {
      this.logger.error(`Error deleting forecast: ${error.message}`);
      throw error;
    }
  }

  async activate(
    id: string,
    tenantId: string,
    userId: string,
  ): Promise<Forecast> {
    try {
      const forecast = await this.findOne(id, tenantId);

      if (forecast.isActive) {
        throw new BadRequestException('Forecast is already active');
      }

      const updatedForecast = await this.forecastModel.findByIdAndUpdate(
        id,
        {
          isActive: true,
          activatedAt: new Date(),
          activatedBy: new Types.ObjectId(userId),
          updatedBy: new Types.ObjectId(userId),
          updatedAt: new Date(),
        },
        { new: true },
      );

      this.logger.log(`Forecast activated: ${id}`);
      return updatedForecast;
    } catch (error) {
      this.logger.error(`Error activating forecast: ${error.message}`);
      throw error;
    }
  }

  async deactivate(
    id: string,
    tenantId: string,
    userId: string,
  ): Promise<Forecast> {
    try {
      const forecast = await this.findOne(id, tenantId);

      if (!forecast.isActive) {
        throw new BadRequestException('Forecast is already inactive');
      }

      const updatedForecast = await this.forecastModel.findByIdAndUpdate(
        id,
        {
          isActive: false,
          deactivatedAt: new Date(),
          deactivatedBy: new Types.ObjectId(userId),
          updatedBy: new Types.ObjectId(userId),
          updatedAt: new Date(),
        },
        { new: true },
      );

      this.logger.log(`Forecast deactivated: ${id}`);
      return updatedForecast;
    } catch (error) {
      this.logger.error(`Error deactivating forecast: ${error.message}`);
      throw error;
    }
  }

  async getForecastStats(tenantId: string): Promise<any> {
    try {
      const stats = await this.forecastModel.aggregate([
        {
          $match: {
            tenantId: new Types.ObjectId(tenantId),
            isDeleted: false,
          },
        },
        {
          $group: {
            _id: null,
            totalForecasts: { $sum: 1 },
            activeForecasts: {
              $sum: {
                $cond: [{ $eq: ['$isActive', true] }, 1, 0],
              },
            },
            inactiveForecasts: {
              $sum: {
                $cond: [{ $eq: ['$isActive', false] }, 1, 0],
              },
            },
            avgTrainingDuration: { $avg: '$trainingDuration' },
            avgConfidenceLevel: { $avg: '$parameters.confidenceLevel' },
          },
        },
      ]);

      const typeStats = await this.forecastModel.aggregate([
        {
          $match: {
            tenantId: new Types.ObjectId(tenantId),
            isDeleted: false,
          },
        },
        {
          $group: {
            _id: '$type',
            count: { $sum: 1 },
            avgAccuracy: { $avg: '$metrics.trainingAccuracy' },
            avgMAE: { $avg: '$metrics.mae' },
          },
        },
        {
          $sort: { count: -1 },
        },
      ]);

      const monthlyStats = await this.forecastModel.aggregate([
        {
          $match: {
            tenantId: new Types.ObjectId(tenantId),
            isDeleted: false,
            forecastDate: { $exists: true },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: '$forecastDate' },
              month: { $month: '$forecastDate' },
            },
            count: { $sum: 1 },
            avgAccuracy: { $avg: '$metrics.trainingAccuracy' },
          },
        },
        {
          $sort: { '_id.year': -1, '_id.month': -1 },
        },
        {
          $limit: 12,
        },
      ]);

      return {
        overview: stats[0] || {
          totalForecasts: 0,
          activeForecasts: 0,
          inactiveForecasts: 0,
          avgTrainingDuration: 0,
          avgConfidenceLevel: 0,
        },
        byType: typeStats,
        byMonth: monthlyStats,
      };
    } catch (error) {
      this.logger.error(`Error getting forecast stats: ${error.message}`);
      throw error;
    }
  }

  async getActiveForecasts(
    tenantId: string,
    type?: string,
  ): Promise<Forecast[]> {
    try {
      const filter: any = {
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
        isActive: true,
      };

      if (type) {
        filter.type = type;
      }

      const forecasts = await this.forecastModel
        .find(filter)
        .sort({ validFrom: -1 })
        .populate('itemId', 'sku name')
        .populate('vendorId', 'name vendorCode')
        .exec();

      return forecasts;
    } catch (error) {
      this.logger.error(`Error getting active forecasts: ${error.message}`);
      throw error;
    }
  }

  async searchForecasts(
    tenantId: string,
    searchTerm: string,
    limit: number = 10,
  ): Promise<Forecast[]> {
    try {
      const forecasts = await this.forecastModel
        .find({
          tenantId: new Types.ObjectId(tenantId),
          isDeleted: false,
          $or: [
            { forecastId: { $regex: searchTerm, $options: 'i' } },
            { itemName: { $regex: searchTerm, $options: 'i' } },
            { vendorName: { $regex: searchTerm, $options: 'i' } },
            { tags: { $in: [new RegExp(searchTerm, 'i')] } },
          ],
        })
        .limit(limit)
        .populate('itemId', 'sku name')
        .populate('vendorId', 'name vendorCode')
        .exec();

      return forecasts;
    } catch (error) {
      this.logger.error(`Error searching forecasts: ${error.message}`);
      throw error;
    }
  }

  private calculateSummaryStats(periods: any[]): any {
    if (!periods || periods.length === 0) {
      return {
        totalPredictedValue: 0,
        averagePredictedValue: 0,
        minPredictedValue: 0,
        maxPredictedValue: 0,
      };
    }

    const values = periods.map((p) => p.predictedValue);
    const total = values.reduce((sum, val) => sum + val, 0);
    const avg = total / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);

    return {
      totalPredictedValue: total,
      averagePredictedValue: avg,
      minPredictedValue: min,
      maxPredictedValue: max,
    };
  }
}

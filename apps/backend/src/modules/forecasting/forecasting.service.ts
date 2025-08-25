import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import {
  Forecast,
  ForecastType,
  ForecastStatus,
  ForecastModel,
} from './schemas/forecast.schema';
import { CreateForecastDto } from './dto/create-forecast.dto';
import { UpdateForecastDto } from './dto/update-forecast.dto';

@Injectable()
export class ForecastingService {
  private readonly logger = new Logger(ForecastingService.name);
  private readonly mlServiceUrl: string;

  constructor(
    @InjectModel(Forecast.name) private readonly forecastModel: Model<Forecast>,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.mlServiceUrl = this.configService.get<string>(
      'ML_SERVICE_URL',
      'http://localhost:8000',
    );
  }

  async create(
    createForecastDto: CreateForecastDto,
    vendorId: string,
  ): Promise<Forecast> {
    try {
      const forecast = new this.forecastModel({
        ...createForecastDto,
        vendorId: new Types.ObjectId(vendorId),
        startDate: new Date(createForecastDto.startDate),
        endDate: new Date(createForecastDto.endDate),
        status: ForecastStatus.PENDING,
      });

      const savedForecast = await forecast.save();

      // Trigger ML service for forecasting
      this.triggerForecastGeneration(savedForecast._id.toString()).catch(
        (error) => {
          this.logger.error(
            `Failed to trigger forecast generation: ${error.message}`,
          );
        },
      );

      return savedForecast;
    } catch (error) {
      this.logger.error(`Error creating forecast: ${error.message}`);
      throw new BadRequestException('Failed to create forecast');
    }
  }

  async findAll(
    vendorId?: string,
    type?: ForecastType,
    status?: ForecastStatus,
  ): Promise<Forecast[]> {
    try {
      const filter: any = {};

      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      if (type) {
        filter.type = type;
      }

      if (status) {
        filter.status = status;
      }

      return await this.forecastModel
        .find(filter)
        .sort({ createdAt: -1 })
        .exec();
    } catch (error) {
      this.logger.error(`Error finding forecasts: ${error.message}`);
      throw new BadRequestException('Failed to retrieve forecasts');
    }
  }

  async findOne(id: string): Promise<Forecast> {
    try {
      const forecast = await this.forecastModel.findById(id).exec();
      if (!forecast) {
        throw new NotFoundException('Forecast not found');
      }
      return forecast;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(`Error finding forecast: ${error.message}`);
      throw new BadRequestException('Failed to retrieve forecast');
    }
  }

  async update(
    id: string,
    updateForecastDto: UpdateForecastDto,
  ): Promise<Forecast> {
    try {
      const forecast = await this.forecastModel
        .findByIdAndUpdate(id, updateForecastDto, { new: true })
        .exec();

      if (!forecast) {
        throw new NotFoundException('Forecast not found');
      }

      return forecast;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(`Error updating forecast: ${error.message}`);
      throw new BadRequestException('Failed to update forecast');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.forecastModel.findByIdAndDelete(id).exec();
      if (!result) {
        throw new NotFoundException('Forecast not found');
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(`Error removing forecast: ${error.message}`);
      throw new BadRequestException('Failed to remove forecast');
    }
  }

  async generateCostForecast(
    vendorId: string,
    forecastPeriod: number,
    model: ForecastModel = ForecastModel.PROPHET,
    confidenceLevel: number = 95,
  ): Promise<Forecast> {
    try {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + forecastPeriod);

      const createForecastDto: CreateForecastDto = {
        type: ForecastType.COST,
        forecastModel: model,
        forecastPeriod,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        confidenceLevel,
        inputData: {
          parameters: { forecastPeriod, confidenceLevel },
          filters: { vendorId },
        },
      };

      return await this.create(createForecastDto, vendorId);
    } catch (error) {
      this.logger.error(`Error generating cost forecast: ${error.message}`);
      throw new BadRequestException('Failed to generate cost forecast');
    }
  }

  async generateInventoryForecast(
    vendorId: string,
    forecastPeriod: number,
    model: ForecastModel = ForecastModel.XGBOOST,
    confidenceLevel: number = 90,
  ): Promise<Forecast> {
    try {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + forecastPeriod);

      const createForecastDto: CreateForecastDto = {
        type: ForecastType.INVENTORY,
        forecastModel: model,
        forecastPeriod,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        confidenceLevel,
        inputData: {
          parameters: { forecastPeriod, confidenceLevel },
          filters: { vendorId },
        },
      };

      return await this.create(createForecastDto, vendorId);
    } catch (error) {
      this.logger.error(
        `Error generating inventory forecast: ${error.message}`,
      );
      throw new BadRequestException('Failed to generate inventory forecast');
    }
  }

  async getForecastStats(vendorId?: string): Promise<any> {
    try {
      const filter: any = {};
      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      const stats = await this.forecastModel.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            totalForecasts: { $sum: 1 },
            completedForecasts: {
              $sum: {
                $cond: [{ $eq: ['$status', ForecastStatus.COMPLETED] }, 1, 0],
              },
            },
            pendingForecasts: {
              $sum: {
                $cond: [{ $eq: ['$status', ForecastStatus.PENDING] }, 1, 0],
              },
            },
            failedForecasts: {
              $sum: {
                $cond: [{ $eq: ['$status', ForecastStatus.FAILED] }, 1, 0],
              },
            },
            avgConfidenceLevel: { $avg: '$confidenceLevel' },
            avgProcessingTime: { $avg: '$metadata.processingTime' },
          },
        },
      ]);

      return (
        stats[0] || {
          totalForecasts: 0,
          completedForecasts: 0,
          pendingForecasts: 0,
          failedForecasts: 0,
          avgConfidenceLevel: 0,
          avgProcessingTime: 0,
        }
      );
    } catch (error) {
      this.logger.error(`Error getting forecast stats: ${error.message}`);
      throw new BadRequestException('Failed to retrieve forecast statistics');
    }
  }

  private async triggerForecastGeneration(forecastId: string): Promise<void> {
    try {
      const forecast = await this.findOne(forecastId);

      // Update status to processing
      await this.forecastModel.findByIdAndUpdate(forecastId, {
        status: ForecastStatus.PROCESSING,
      });

      // Call ML service
      const response = await firstValueFrom(
        this.httpService.post(`${this.mlServiceUrl}/api/v1/forecast`, {
          forecastId,
          type: forecast.type,
          model: forecast.forecastModel,
          inputData: forecast.inputData,
          parameters: {
            forecastPeriod: forecast.forecastPeriod,
            confidenceLevel: forecast.confidenceLevel,
            startDate: forecast.startDate,
            endDate: forecast.endDate,
          },
        }),
      );

      if (response.status === 200) {
        this.logger.log(
          `Forecast generation triggered successfully for ID: ${forecastId}`,
        );
      }
    } catch (error) {
      this.logger.error(
        `Error triggering forecast generation: ${error.message}`,
      );

      // Update status to failed
      await this.forecastModel.findByIdAndUpdate(forecastId, {
        status: ForecastStatus.FAILED,
      });
    }
  }

  async updateForecastResults(
    forecastId: string,
    results: any,
  ): Promise<Forecast> {
    try {
      const existingForecast = await this.findOne(forecastId);
      const forecast = await this.forecastModel
        .findByIdAndUpdate(
          forecastId,
          {
            forecastResults: results,
            status: ForecastStatus.COMPLETED,
            'metadata.processingTime':
              Date.now() -
              new Date(existingForecast._id.getTimestamp()).getTime(),
            'metadata.lastTrainingDate': new Date(),
          },
          { new: true },
        )
        .exec();

      if (!forecast) {
        throw new NotFoundException('Forecast not found');
      }

      return forecast;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.error(`Error updating forecast results: ${error.message}`);
      throw new BadRequestException('Failed to update forecast results');
    }
  }
}

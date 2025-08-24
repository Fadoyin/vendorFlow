import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum ForecastType {
  COST = 'cost',
  INVENTORY = 'inventory',
  DEMAND = 'demand',
  SUPPLY = 'supply',
}

export enum ForecastStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum ForecastModel {
  ARIMA = 'arima',
  ETS = 'ets',
  DEEPAR = 'deepar',
  PROPHET = 'prophet',
  XGBOOST = 'xgboost',
}

@Schema({ timestamps: true })
export class ForecastResult {
  @Prop({ required: true })
  date: Date;

  @Prop({ required: true, min: 0 })
  predictedValue: number;

  @Prop({ min: 0 })
  lowerBound?: number;

  @Prop({ min: 0 })
  upperBound?: number;

  @Prop({ min: 0, max: 1 })
  confidence?: number;
}

@Schema({ timestamps: true })
export class Forecast extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Vendor' })
  vendorId: Types.ObjectId;

  @Prop({ required: true, enum: ForecastType })
  type: ForecastType;

  @Prop({ required: true, enum: ForecastStatus, default: ForecastStatus.PENDING })
  status: ForecastStatus;

  @Prop({ required: true, enum: ForecastModel })
  model: ForecastModel;

  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true })
  forecastPeriod: number; // in months

  @Prop({ required: true, min: 0 })
  baseMonthlyBudget: number;

  @Prop({ type: [String] })
  categories: string[];

  @Prop({ type: [Types.ObjectId], ref: 'Inventory' })
  inventoryItems: Types.ObjectId[];

  @Prop({ type: [Types.ObjectId], ref: 'Supplier' })
  suppliers: Types.ObjectId[];

  @Prop({ type: [ForecastResult] })
  results: ForecastResult[];

  @Prop()
  totalPredictedCost?: number;

  @Prop()
  monthlyBreakdown?: Array<{
    month: string;
    predictedCost: number;
    categoryBreakdown: Array<{
      category: string;
      cost: number;
      percentage: number;
    }>;
  }>;

  @Prop()
  growthRate?: number;

  @Prop()
  seasonalFactors?: Array<{
    month: string;
    factor: number;
  }>;

  @Prop()
  riskAssessment?: {
    riskLevel: 'low' | 'medium' | 'high';
    riskFactors: string[];
    recommendations: string[];
  };

  @Prop()
  accuracy?: number;

  @Prop()
  awsForecastArn?: string;

  @Prop()
  awsDatasetArn?: string;

  @Prop()
  awsPredictorArn?: string;

  @Prop()
  processingTime?: number; // in seconds

  @Prop()
  errorMessage?: string;

  @Prop()
  notes?: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  createdBy?: Types.ObjectId;

  @Prop()
  lastRunAt?: Date;

  @Prop()
  nextRunAt?: Date;

  @Prop()
  schedule?: string; // cron expression for recurring forecasts
}

export const ForecastSchema = SchemaFactory.createForClass(Forecast);

// Indexes for better query performance
ForecastSchema.index({ vendorId: 1 });
ForecastSchema.index({ type: 1 });
ForecastSchema.index({ status: 1 });
ForecastSchema.index({ model: 1 });
ForecastSchema.index({ startDate: 1 });
ForecastSchema.index({ endDate: 1 });
ForecastSchema.index({ createdBy: 1 });
ForecastSchema.index({ lastRunAt: 1 });
ForecastSchema.index({ nextRunAt: 1 });

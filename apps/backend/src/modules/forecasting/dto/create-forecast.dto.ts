import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNumber,
  IsDateString,
  IsOptional,
  IsString,
  IsArray,
  Min,
  Max,
  IsObject,
} from 'class-validator';
import { ForecastType, ForecastModel } from '../schemas/forecast.schema';

export class CreateForecastDto {
  @ApiProperty({
    description: 'Type of forecast to generate',
    enum: ForecastType,
  })
  @IsEnum(ForecastType)
  type: ForecastType;

  @ApiProperty({
    description: 'ML model to use for forecasting',
    enum: ForecastModel,
  })
  @IsEnum(ForecastModel)
  forecastModel: ForecastModel;

  @ApiProperty({
    description: 'Forecast period in days',
    minimum: 1,
    maximum: 365,
  })
  @IsNumber()
  @Min(1)
  @Max(365)
  forecastPeriod: number;

  @ApiProperty({ description: 'Start date for the forecast' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'End date for the forecast' })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    description: 'Confidence level percentage',
    minimum: 0,
    maximum: 100,
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  confidenceLevel: number;

  @ApiPropertyOptional({ description: 'Input data for the forecast' })
  @IsOptional()
  @IsObject()
  inputData?: {
    historicalData?: any[];
    parameters?: Record<string, any>;
    filters?: Record<string, any>;
  };

  @ApiPropertyOptional({ description: 'Additional notes for the forecast' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Tags for categorizing the forecast' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

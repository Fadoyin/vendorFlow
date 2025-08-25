import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsEnum,
  IsArray,
  ValidateNested,
  IsBoolean,
  IsDateString,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ItemDimensionsDto {
  @ApiPropertyOptional({ description: 'Item length' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  length?: number;

  @ApiPropertyOptional({ description: 'Item width' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  width?: number;

  @ApiPropertyOptional({ description: 'Item height' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  height?: number;

  @ApiPropertyOptional({
    description: 'Dimension unit',
    enum: ['cm', 'm', 'inch'],
  })
  @IsOptional()
  @IsEnum(['cm', 'm', 'inch'])
  dimensionUnit?: string;

  @ApiPropertyOptional({ description: 'Item weight' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  weight?: number;

  @ApiPropertyOptional({ description: 'Weight unit', enum: ['g', 'kg', 'lb'] })
  @IsOptional()
  @IsEnum(['g', 'kg', 'lb'])
  weightUnit?: string;
}

export class ItemPricingDto {
  @ApiProperty({ description: 'Cost price' })
  @IsNumber()
  @Min(0)
  costPrice: number;

  @ApiPropertyOptional({ description: 'Selling price' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  sellingPrice?: number;

  @ApiPropertyOptional({ description: 'Wholesale price' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  wholesalePrice?: number;

  @ApiProperty({ description: 'Currency code' })
  @IsString()
  currency: string;

  @ApiPropertyOptional({ description: 'Tax rate percentage' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  taxRate?: number;

  @ApiPropertyOptional({ description: 'Discount rate percentage' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  discountRate?: number;
}

export class ItemInventoryDto {
  @ApiProperty({ description: 'Current stock level' })
  @IsNumber()
  @Min(0)
  currentStock: number;

  @ApiProperty({ description: 'Reorder point' })
  @IsNumber()
  @Min(0)
  reorderPoint: number;

  @ApiProperty({ description: 'Reorder quantity' })
  @IsNumber()
  @Min(0)
  reorderQuantity: number;

  @ApiPropertyOptional({ description: 'Maximum stock level' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxStock?: number;

  @ApiPropertyOptional({ description: 'Minimum stock level' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minStock?: number;

  @ApiProperty({ description: 'Stock unit of measure' })
  @IsEnum(['piece', 'kg', 'l', 'm', 'box', 'pack', 'roll', 'set'])
  stockUnit: string;

  @ApiPropertyOptional({ description: 'Storage locations' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  storageLocations?: string[];

  @ApiPropertyOptional({ description: 'Primary storage location' })
  @IsOptional()
  @IsString()
  primaryLocation?: string;
}

export class ItemSupplierDto {
  @ApiProperty({ description: 'Vendor ID' })
  @IsString()
  vendorId: string;

  @ApiPropertyOptional({ description: 'Vendor item code' })
  @IsOptional()
  @IsString()
  vendorItemCode?: string;

  @ApiPropertyOptional({ description: 'Lead time in days' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  leadTime?: number;

  @ApiPropertyOptional({ description: 'Minimum order quantity' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumOrderQuantity?: number;

  @ApiPropertyOptional({ description: 'Unit cost from this vendor' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  unitCost?: number;

  @ApiPropertyOptional({ description: 'Currency for this vendor' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiPropertyOptional({ description: 'Whether this is the preferred vendor' })
  @IsOptional()
  @IsBoolean()
  isPreferred?: boolean;
}

export class CreateItemDto {
  @ApiProperty({ description: 'SKU code' })
  @IsString()
  sku: string;

  @ApiProperty({ description: 'Item name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Item description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'Item category',
    enum: [
      'raw_materials',
      'finished_goods',
      'work_in_progress',
      'packaging',
      'supplies',
      'equipment',
      'other',
    ],
  })
  @IsEnum([
    'raw_materials',
    'finished_goods',
    'work_in_progress',
    'packaging',
    'supplies',
    'equipment',
    'other',
  ])
  category: string;

  @ApiProperty({ description: 'Unit of measure' })
  @IsEnum([
    'piece',
    'kg',
    'l',
    'm',
    'box',
    'pack',
    'roll',
    'set',
    'pair',
    'dozen',
    'hundred',
    'thousand',
  ])
  unitOfMeasure: string;

  @ApiPropertyOptional({ description: 'Tags for categorization' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ description: 'Brand name' })
  @IsOptional()
  @IsString()
  brand?: string;

  @ApiPropertyOptional({ description: 'Model number' })
  @IsOptional()
  @IsString()
  model?: string;

  @ApiPropertyOptional({ description: 'Manufacturer name' })
  @IsOptional()
  @IsOptional()
  @IsString()
  manufacturer?: string;

  @ApiPropertyOptional({ description: 'Country of origin' })
  @IsOptional()
  @IsString()
  countryOfOrigin?: string;

  @ApiPropertyOptional({ description: 'Barcode' })
  @IsOptional()
  @IsString()
  barcode?: string;

  @ApiPropertyOptional({ description: 'Item dimensions' })
  @IsOptional()
  @ValidateNested()
  @Type(() => ItemDimensionsDto)
  dimensions?: ItemDimensionsDto;

  @ApiProperty({ description: 'Item pricing' })
  @ValidateNested()
  @Type(() => ItemPricingDto)
  pricing: ItemPricingDto;

  @ApiProperty({ description: 'Inventory settings' })
  @ValidateNested()
  @Type(() => ItemInventoryDto)
  inventory: ItemInventoryDto;

  @ApiPropertyOptional({ description: 'Item suppliers' })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemSupplierDto)
  suppliers?: ItemSupplierDto[];

  @ApiPropertyOptional({ description: 'Primary supplier ID' })
  @IsOptional()
  @IsString()
  primarySupplier?: string;

  @ApiPropertyOptional({ description: 'Whether item is serialized' })
  @IsOptional()
  @IsBoolean()
  isSerialized?: boolean;

  @ApiPropertyOptional({ description: 'Whether item is lot tracked' })
  @IsOptional()
  @IsBoolean()
  isLotTracked?: boolean;

  @ApiPropertyOptional({ description: 'Expiry date' })
  @IsOptional()
  @IsDateString()
  expiryDate?: string;

  @ApiPropertyOptional({ description: 'Shelf life in days' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  shelfLife?: number;

  @ApiPropertyOptional({ description: 'Shelf life unit' })
  @IsOptional()
  @IsEnum(['days', 'weeks', 'months', 'years'])
  shelfLifeUnit?: string;

  @ApiPropertyOptional({ description: 'Additional notes' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Custom fields' })
  @IsOptional()
  customFields?: Record<string, any>;
}

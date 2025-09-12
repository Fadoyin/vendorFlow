import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum InventoryStatus {
  IN_STOCK = 'in_stock',
  LOW_STOCK = 'low_stock',
  OUT_OF_STOCK = 'out_of_stock',
  DISCONTINUED = 'discontinued',
}

export enum InventoryCategory {
  FOOD_SUPPLIES = 'food_supplies',
  BEVERAGES = 'beverages',
  DAIRY = 'dairy',
  MEAT = 'meat',
  PRODUCE = 'produce',
  PACKAGING = 'packaging',
  EQUIPMENT = 'equipment',
  OTHER = 'other',
}

@Schema({ timestamps: true })
export class Inventory extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'Vendor' })
  vendorId: Types.ObjectId;

  @Prop({ required: true })
  stockName: string;

  @Prop({ required: true, unique: true })
  sku: string;

  @Prop({ required: true, enum: InventoryCategory })
  category: InventoryCategory;

  @Prop({ required: true, enum: InventoryStatus, default: InventoryStatus.IN_STOCK })
  status: InventoryStatus;

  @Prop({ required: true, min: 0 })
  currentStock: number;

  @Prop({ required: true, min: 0 })
  maxStock: number;

  @Prop({ required: true, min: 0 })
  minStock: number;

  @Prop({ required: true, min: 0 })
  reorderPoint: number;

  @Prop({ required: true, min: 0 })
  unitPrice: number;

  @Prop({ required: true, min: 0 })
  costPrice: number;

  @Prop({ min: 0 })
  sellingPrice?: number;

  @Prop()
  description?: string;

  @Prop()
  brand?: string;

  @Prop()
  model?: string;

  @Prop()
  size?: string;

  @Prop()
  weight?: number;

  @Prop()
  unit?: string;

  @Prop({ type: [String] })
  tags?: string[];

  @Prop()
  image?: string;

  @Prop({ type: [String] })
  images?: string[];

  @Prop({ type: Types.ObjectId, ref: 'Supplier' })
  primarySupplier?: Types.ObjectId;

  @Prop({ type: [Types.ObjectId], ref: 'Supplier' })
  suppliers: Types.ObjectId[];

  @Prop()
  leadTime?: number; // in days

  @Prop()
  shelfLife?: number; // in days

  @Prop()
  location?: string;

  @Prop()
  notes?: string;

  @Prop({ default: 0 })
  totalSold: number;

  @Prop({ default: 0 })
  totalPurchased: number;

  @Prop()
  lastPurchaseDate?: Date;

  @Prop()
  lastSaleDate?: Date;

  @Prop({ default: 0 })
  monthlyConsumption: number;

  @Prop({ default: 0 })
  forecastedDemand: number;

  @Prop()
  riskLevel?: 'low' | 'medium' | 'high';

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ type: Date })
  expiryDate?: Date;

  @Prop()
  barcode?: string;

  @Prop()
  qrCode?: string;
}

export const InventorySchema = SchemaFactory.createForClass(Inventory);

// Indexes for better query performance
InventorySchema.index({ vendorId: 1 });
InventorySchema.index({ sku: 1 });
InventorySchema.index({ stockName: 1 });
InventorySchema.index({ category: 1 });
InventorySchema.index({ status: 1 });
InventorySchema.index({ currentStock: 1 });
InventorySchema.index({ reorderPoint: 1 });
InventorySchema.index({ expiryDate: 1 });

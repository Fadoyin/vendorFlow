import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum VendorStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  SUSPENDED = 'suspended',
}

export enum VendorCategory {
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
export class Vendor extends Document {
  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  userId: Types.ObjectId;

  @Prop({ required: true })
  companyName: string;

  @Prop({ required: true })
  businessName: string;

  @Prop({ required: true, unique: true })
  vendorCode: string;

  @Prop({ required: true, enum: VendorCategory })
  category: VendorCategory;

  @Prop({ required: true, enum: VendorStatus, default: VendorStatus.PENDING })
  status: VendorStatus;

  @Prop()
  description?: string;

  @Prop()
  website?: string;

  @Prop()
  phone: string;

  @Prop()
  email: string;

  @Prop()
  address: string;

  @Prop()
  city: string;

  @Prop()
  state: string;

  @Prop()
  zipCode: string;

  @Prop()
  country: string;

  @Prop()
  taxId?: string;

  @Prop()
  businessLicense?: string;

  @Prop()
  insuranceInfo?: string;

  @Prop()
  paymentTerms?: string;

  @Prop()
  creditLimit?: number;

  @Prop()
  rating?: number;

  @Prop()
  totalOrders?: number;

  @Prop()
  totalSpent?: number;

  @Prop()
  lastOrderDate?: Date;

  @Prop()
  logo?: string;

  @Prop()
  documents?: string[];

  @Prop({ type: [Types.ObjectId], ref: 'Supplier' })
  suppliers: Types.ObjectId[];

  @Prop({ type: [Types.ObjectId], ref: 'Inventory' })
  inventory: Types.ObjectId[];

  @Prop({ type: [Types.ObjectId], ref: 'Order' })
  orders: Types.ObjectId[];

  @Prop({ default: true })
  isActive: boolean;

  @Prop()
  approvedBy?: Types.ObjectId;

  @Prop()
  approvedAt?: Date;

  @Prop()
  notes?: string;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);

// Indexes for better query performance
VendorSchema.index({ userId: 1 });
VendorSchema.index({ companyName: 1 });
VendorSchema.index({ vendorCode: 1 });
VendorSchema.index({ category: 1 });
VendorSchema.index({ status: 1 });
VendorSchema.index({ city: 1 });
VendorSchema.index({ state: 1 });

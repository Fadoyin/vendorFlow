import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export enum OrderStatus {
  PLACED = 'placed',
  CONFIRMED = 'confirmed',
  DISPATCHED = 'dispatched',
  ENROUTE = 'enroute',
  ARRIVED = 'arrived',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export enum OrderPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

@Schema({ timestamps: true })
export class OrderItem {
  @Prop({ type: Types.ObjectId, ref: 'Item', required: true })
  itemId: Types.ObjectId;

  @Prop({ required: true })
  itemName: string;

  @Prop({ required: true })
  sku: string;

  @Prop({ required: true, min: 1 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  unitPrice: number;

  @Prop({ required: true, min: 0 })
  totalPrice: number;

  @Prop()
  description?: string;

  @Prop()
  notes?: string;
}

@Schema({ timestamps: true })
export class Order extends Document {
  @Prop({ required: true, unique: true })
  orderNumber: string;

  @Prop({ type: Types.ObjectId, ref: 'Vendor', required: true })
  vendorId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Supplier', required: true })
  supplierId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  approvedBy?: Types.ObjectId;

  @Prop({ required: true, enum: OrderStatus, default: OrderStatus.PLACED })
  status: OrderStatus;

  @Prop({ enum: OrderPriority, default: OrderPriority.MEDIUM })
  priority: OrderPriority;

  @Prop({ required: true })
  orderDate: Date;

  @Prop()
  expectedDeliveryDate?: Date;

  @Prop()
  actualDeliveryDate?: Date;

  @Prop({ type: [OrderItem], required: true })
  items: OrderItem[];

  @Prop({ required: true, min: 0 })
  subtotal: number;

  @Prop({ min: 0, default: 0 })
  taxAmount: number;

  @Prop({ min: 0, default: 0 })
  shippingCost: number;

  @Prop({ min: 0, default: 0 })
  discountAmount: number;

  @Prop({ required: true, min: 0 })
  totalAmount: number;

  @Prop()
  currency: string;

  @Prop()
  paymentTerms?: string;

  @Prop()
  shippingAddress?: string;

  @Prop()
  billingAddress?: string;

  @Prop()
  notes?: string;

  @Prop()
  internalNotes?: string;

  @Prop()
  supplierNotes?: string;

  @Prop()
  trackingNumber?: string;

  @Prop()
  carrier?: string;

  @Prop()
  shippingMethod?: string;

  @Prop()
  estimatedShippingDays?: number;

  @Prop()
  actualShippingDays?: number;

  @Prop()
  qualityRating?: number;

  @Prop()
  deliveryRating?: number;

  @Prop()
  overallRating?: number;

  @Prop()
  isUrgent: boolean;

  @Prop()
  requiresApproval: boolean;

  @Prop()
  approvedAt?: Date;

  @Prop()
  rejectedAt?: Date;

  @Prop()
  rejectionReason?: string;

  @Prop()
  cancelledAt?: Date;

  @Prop()
  cancellationReason?: string;

  @Prop()
  dispatchedAt?: Date;

  @Prop()
  enrouteAt?: Date;

  @Prop()
  arrivedAt?: Date;

  @Prop()
  lastStatusUpdate?: Date;

  @Prop()
  statusHistory?: Array<{
    status: OrderStatus;
    timestamp: Date;
    updatedBy: Types.ObjectId;
    notes?: string;
  }>;

  @Prop()
  attachments?: string[];

  @Prop()
  tags?: string[];

  @Prop({ default: true })
  isActive: boolean;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

// Indexes for better query performance
OrderSchema.index({ orderNumber: 1 });
OrderSchema.index({ vendorId: 1 });
OrderSchema.index({ supplierId: 1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ orderDate: -1 });
OrderSchema.index({ expectedDeliveryDate: 1 });
OrderSchema.index({ createdBy: 1 });
OrderSchema.index({ priority: 1 });
OrderSchema.index({ isUrgent: 1 });
OrderSchema.index({ totalAmount: -1 });
OrderSchema.index({ 'items.itemId': 1 });
OrderSchema.index({ trackingNumber: 1 });
OrderSchema.index({ isActive: 1 });

// Compound indexes for common queries
OrderSchema.index({ vendorId: 1, status: 1 });
OrderSchema.index({ supplierId: 1, status: 1 });
OrderSchema.index({ status: 1, orderDate: -1 });
OrderSchema.index({ vendorId: 1, orderDate: -1 });
OrderSchema.index({ supplierId: 1, orderDate: -1 });

import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderStatus, OrderItem } from '../../common/schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(@InjectModel(Order.name) private orderModel: Model<Order>) {}

  async create(createOrderDto: CreateOrderDto, userId: string): Promise<Order> {
    try {
      // Check if order ID already exists
      const existingOrder = await this.orderModel.findOne({
        orderId: createOrderDto.orderId,
      });

      if (existingOrder) {
        throw new BadRequestException(
          `Order with ID ${createOrderDto.orderId} already exists`,
        );
      }

      // Calculate totals and map item fields to match schema
      const items = createOrderDto.items.map((item) => ({
        inventoryId: new Types.ObjectId(item.itemId),
        stockName: item.itemName,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.quantity * item.unitPrice,
        notes: item.notes,
      }));

      const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
      const totalAmount =
        subtotal +
        (createOrderDto.taxAmount || 0) +
        (createOrderDto.shippingCost || 0) -
        (createOrderDto.discountAmount || 0);

      // Set default values and map fields to match schema
      const orderData = {
        orderId: createOrderDto.orderId,
        vendorId: new Types.ObjectId(createOrderDto.vendorId),
        supplierId: new Types.ObjectId(createOrderDto.supplierId),
        status: createOrderDto.status || OrderStatus.PLACED,
        priority: createOrderDto.priority || 'medium',
        orderDate: new Date(createOrderDto.orderDate),
        expectedArrivalDate: createOrderDto.expectedDeliveryDate
          ? new Date(createOrderDto.expectedDeliveryDate)
          : undefined,
        items,
        subtotal,
        tax: createOrderDto.taxAmount || 0,
        shipping: createOrderDto.shippingCost || 0,
        discount: createOrderDto.discountAmount || 0,
        totalAmount,
        currency: createOrderDto.currency || 'USD',
        paymentTerms: createOrderDto.paymentTerms,
        shippingAddress: createOrderDto.shippingAddress,
        billingAddress: createOrderDto.billingAddress,
        notes: createOrderDto.notes,
        internalNotes: createOrderDto.internalNotes,
        isActive: true,
        statusHistory: [
          {
            status: OrderStatus.PLACED,
            timestamp: new Date(),
            updatedBy: new Types.ObjectId(userId),
            notes: 'Order created',
          },
        ],
      };

      const createdOrder = new this.orderModel(orderData);
      const savedOrder = await createdOrder.save();

      this.logger.log(`Order created successfully: ${savedOrder.orderId}`);
      return savedOrder;
    } catch (error) {
      this.logger.error(`Error creating order: ${error.message}`);
      throw error;
    }
  }

  async findAll(query: any = {}): Promise<Order[]> {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        status,
        vendorId,
        supplierId,
        priority,
        isUrgent,
        startDate,
        endDate,
        sortBy = 'orderDate',
        sortOrder = 'desc',
      } = query;

      // Build filter conditions
      const filter: any = {};

      if (search) {
        filter.$or = [
          { orderId: { $regex: search, $options: 'i' } },
          { 'items.itemName': { $regex: search, $options: 'i' } },
          { notes: { $regex: search, $options: 'i' } },
        ];
      }

      if (status) {
        filter.status = status;
      }

      if (vendorId) {
        filter.vendorId = new Types.ObjectId(vendorId);
      }

      if (supplierId) {
        filter.supplierId = new Types.ObjectId(supplierId);
      }

      if (priority) {
        filter.priority = priority;
      }

      if (isUrgent !== undefined) {
        filter.isUrgent = isUrgent === 'true';
      }

      if (startDate || endDate) {
        filter.orderDate = {};
        if (startDate) {
          filter.orderDate.$gte = new Date(startDate);
        }
        if (endDate) {
          filter.orderDate.$lte = new Date(endDate);
        }
      }

      // Build sort conditions
      const sort: any = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Execute query with pagination
      const orders = await this.orderModel
        .find(filter)
        // .populate('vendorId', 'companyName vendorCode') // Temporarily disabled
        // .populate('supplierId', 'supplierName supplierCode') // Temporarily disabled
        // .populate('createdBy', 'firstName lastName email') // Temporarily disabled
        .sort(sort)
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

      this.logger.log(`Retrieved ${orders.length} orders`);
      return orders;
    } catch (error) {
      this.logger.error(`Error retrieving orders: ${error.message}`);
      throw error;
    }
  }

  async findOne(id: string): Promise<Order> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid order ID format');
      }

      const order = await this.orderModel
        .findById(id)
        .populate('vendorId', 'companyName vendorCode')
        .populate('supplierId', 'supplierName supplierCode')
        .populate('createdBy', 'firstName lastName email')
        .populate('approvedBy', 'firstName lastName email')
        .exec();

      if (!order) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      this.logger.log(`Retrieved order: ${order.orderId}`);
      return order;
    } catch (error) {
      this.logger.error(`Error retrieving order ${id}: ${error.message}`);
      throw error;
    }
  }

  async findByOrderId(orderId: string): Promise<Order> {
    try {
      const order = await this.orderModel
        .findOne({ orderId })
        .populate('vendorId', 'companyName vendorCode')
        .populate('supplierId', 'supplierName supplierCode')
        .populate('createdBy', 'firstName lastName email')
        .exec();

      if (!order) {
        throw new NotFoundException(`Order with ID ${orderId} not found`);
      }

      return order;
    } catch (error) {
      this.logger.error(
        `Error retrieving order by ID ${orderId}: ${error.message}`,
      );
      throw error;
    }
  }

  async update(
    id: string,
    updateOrderDto: UpdateOrderDto,
    userId: string,
  ): Promise<Order> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid order ID format');
      }

      // Check if order ID is being updated and if it already exists
      if (updateOrderDto.orderId) {
        const existingOrder = await this.orderModel.findOne({
          orderId: updateOrderDto.orderId,
          _id: { $ne: id },
        });

        if (existingOrder) {
          throw new BadRequestException(
            `Order with ID ${updateOrderDto.orderId} already exists`,
          );
        }
      }

      // Create update object for database
      const updateData: any = { ...updateOrderDto };

      // Recalculate totals if items are updated
      if (updateOrderDto.items) {
        const items = updateOrderDto.items.map((item) => ({
          inventoryId: new Types.ObjectId(item.itemId),
          stockName: item.itemName,
          sku: item.sku,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.quantity * item.unitPrice,
          notes: item.notes,
        }));

        const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
        const totalAmount =
          subtotal +
          (updateOrderDto.taxAmount || 0) +
          (updateOrderDto.shippingCost || 0) -
          (updateOrderDto.discountAmount || 0);

        updateData.items = items;
        updateData.subtotal = subtotal;
        updateData.totalAmount = totalAmount;
      }

      // Map field names to match schema
      if (updateOrderDto.taxAmount !== undefined) {
        updateData.tax = updateOrderDto.taxAmount;
      }
      if (updateOrderDto.shippingCost !== undefined) {
        updateData.shipping = updateOrderDto.shippingCost;
      }
      if (updateOrderDto.discountAmount !== undefined) {
        updateData.discount = updateOrderDto.discountAmount;
      }
      if (updateOrderDto.expectedDeliveryDate !== undefined) {
        updateData.expectedArrivalDate = updateOrderDto.expectedDeliveryDate
          ? new Date(updateOrderDto.expectedDeliveryDate)
          : undefined;
      }

      // Convert string IDs to ObjectIds
      if (updateOrderDto.vendorId) {
        updateData.vendorId = new Types.ObjectId(updateOrderDto.vendorId);
      }
      if (updateOrderDto.supplierId) {
        updateData.supplierId = new Types.ObjectId(updateOrderDto.supplierId);
      }

      const updatedOrder = await this.orderModel
        .findByIdAndUpdate(id, updateData, { new: true, runValidators: true })
        .populate('vendorId', 'companyName vendorCode')
        .populate('supplierId', 'supplierName supplierCode')
        .populate('createdBy', 'firstName lastName email')
        .exec();

      if (!updatedOrder) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      this.logger.log(`Order updated successfully: ${updatedOrder.orderId}`);
      return updatedOrder;
    } catch (error) {
      this.logger.error(`Error updating order ${id}: ${error.message}`);
      throw error;
    }
  }

  async updateStatus(
    id: string,
    newStatus: OrderStatus,
    userId: string,
    notes?: string,
  ): Promise<Order> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid order ID format');
      }

      const order = await this.orderModel.findById(id).exec();
      if (!order) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      // Validate status transition
      const validTransitions = this.getValidStatusTransitions(order.status);
      if (!validTransitions.includes(newStatus)) {
        throw new BadRequestException(
          `Invalid status transition from ${order.status} to ${newStatus}`,
        );
      }

      // Update status and related fields
      const updateData: any = {
        status: newStatus,
        lastStatusUpdate: new Date(),
        $push: {
          statusHistory: {
            status: newStatus,
            timestamp: new Date(),
            updatedBy: new Types.ObjectId(userId),
            notes: notes || `Status changed to ${newStatus}`,
          },
        },
      };

      // Set specific timestamps based on status
      switch (newStatus) {
        case OrderStatus.CONFIRMED:
          updateData.approvedAt = new Date();
          updateData.approvedBy = new Types.ObjectId(userId);
          break;
        case OrderStatus.DISPATCHED:
          updateData.dispatchedAt = new Date();
          break;
        case OrderStatus.ENROUTE:
          updateData.enrouteAt = new Date();
          break;
        case OrderStatus.ARRIVED:
          updateData.arrivedAt = new Date();
          updateData.actualDeliveryDate = new Date();
          break;
        case OrderStatus.REJECTED:
          updateData.rejectedAt = new Date();
          break;
        case OrderStatus.CANCELLED:
          updateData.cancelledAt = new Date();
          break;
      }

      const updatedOrder = await this.orderModel
        .findByIdAndUpdate(id, updateData, { new: true })
        .populate('vendorId', 'companyName vendorCode')
        .populate('supplierId', 'supplierName supplierCode')
        .populate('createdBy', 'firstName lastName email')
        .exec();

      this.logger.log(
        `Order status updated: ${updatedOrder.orderId} -> ${newStatus}`,
      );
      return updatedOrder;
    } catch (error) {
      this.logger.error(`Error updating order status ${id}: ${error.message}`);
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      if (!Types.ObjectId.isValid(id)) {
        throw new BadRequestException('Invalid order ID format');
      }

      const order = await this.orderModel.findById(id).exec();

      if (!order) {
        throw new NotFoundException(`Order with ID ${id} not found`);
      }

      // Check if order can be deleted
      if (
        order.status !== OrderStatus.PLACED &&
        order.status !== OrderStatus.CANCELLED
      ) {
        throw new BadRequestException(
          `Cannot delete order with status ${order.status}`,
        );
      }

      await this.orderModel.findByIdAndDelete(id).exec();
      this.logger.log(`Order deleted: ${order.orderId}`);
    } catch (error) {
      this.logger.error(`Error deleting order ${id}: ${error.message}`);
      throw error;
    }
  }

  async getOrderStats(): Promise<any> {
    try {
      const stats = await this.orderModel.aggregate([
        {
          $group: {
            _id: null,
            totalOrders: { $sum: 1 },
            totalValue: { $sum: '$totalAmount' },
            averageOrderValue: { $avg: '$totalAmount' },
            pendingOrders: {
              $sum: { $cond: [{ $eq: ['$status', OrderStatus.PLACED] }, 1, 0] },
            },
            confirmedOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.CONFIRMED] }, 1, 0],
              },
            },
            dispatchedOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.DISPATCHED] }, 1, 0],
              },
            },
            enrouteOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.ENROUTE] }, 1, 0],
              },
            },
            arrivedOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.ARRIVED] }, 1, 0],
              },
            },
            rejectedOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.REJECTED] }, 1, 0],
              },
            },
            cancelledOrders: {
              $sum: {
                $cond: [{ $eq: ['$status', OrderStatus.CANCELLED] }, 1, 0],
              },
            },
            urgentOrders: { $sum: { $cond: ['$isUrgent', 1, 0] } },
          },
        },
      ]);

      const statusStats = await this.orderModel.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            totalValue: { $sum: '$totalAmount' },
            averageValue: { $avg: '$totalAmount' },
          },
        },
        { $sort: { count: -1 } },
      ]);

      const priorityStats = await this.orderModel.aggregate([
        {
          $group: {
            _id: '$priority',
            count: { $sum: 1 },
            totalValue: { $sum: '$totalAmount' },
          },
        },
        { $sort: { count: -1 } },
      ]);

      return {
        overview: stats[0] || {},
        byStatus: statusStats,
        byPriority: priorityStats,
      };
    } catch (error) {
      this.logger.error(`Error retrieving order stats: ${error.message}`);
      throw error;
    }
  }

  async getOrdersByVendor(vendorId: string): Promise<Order[]> {
    try {
      if (!Types.ObjectId.isValid(vendorId)) {
        throw new BadRequestException('Invalid vendor ID format');
      }

      const orders = await this.orderModel
        .find({ vendorId: new Types.ObjectId(vendorId) })
        .populate('supplierId', 'supplierName supplierCode')
        .sort({ orderDate: -1 })
        .exec();

      this.logger.log(
        `Retrieved ${orders.length} orders for vendor: ${vendorId}`,
      );
      return orders;
    } catch (error) {
      this.logger.error(
        `Error retrieving orders by vendor ${vendorId}: ${error.message}`,
      );
      throw error;
    }
  }

  async getOrdersBySupplier(supplierId: string): Promise<Order[]> {
    try {
      if (!Types.ObjectId.isValid(supplierId)) {
        throw new BadRequestException('Invalid supplier ID format');
      }

      const orders = await this.orderModel
        .find({ supplierId: new Types.ObjectId(supplierId) })
        .populate('vendorId', 'companyName vendorCode')
        .sort({ orderDate: -1 })
        .exec();

      this.logger.log(
        `Retrieved ${orders.length} orders for supplier: ${supplierId}`,
      );
      return orders;
    } catch (error) {
      this.logger.error(
        `Error retrieving orders by supplier ${supplierId}: ${error.message}`,
      );
      throw error;
    }
  }

  private getValidStatusTransitions(currentStatus: OrderStatus): OrderStatus[] {
    const transitions: Record<OrderStatus, OrderStatus[]> = {
      [OrderStatus.PLACED]: [
        OrderStatus.CONFIRMED,
        OrderStatus.REJECTED,
        OrderStatus.CANCELLED,
      ],
      [OrderStatus.CONFIRMED]: [OrderStatus.DISPATCHED, OrderStatus.CANCELLED],
      [OrderStatus.DISPATCHED]: [OrderStatus.ENROUTE, OrderStatus.CANCELLED],
      [OrderStatus.ENROUTE]: [OrderStatus.ARRIVED, OrderStatus.CANCELLED],
      [OrderStatus.ARRIVED]: [],
      [OrderStatus.REJECTED]: [],
      [OrderStatus.CANCELLED]: [],
    };

    return transitions[currentStatus] || [];
  }
}

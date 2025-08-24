import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { OrdersService } from './orders.service';
import { Order, OrderStatus, OrderPriority } from '../../common/schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';

describe('OrdersService', () => {
  let service: OrdersService;
  let mockOrderModel: any;

  const mockOrder = {
    _id: '507f1f77bcf86cd799439011',
    orderNumber: 'ORD-2024-001',
    vendorId: '507f1f77bcf86cd799439012',
    supplierId: '507f1f77bcf86cd799439013',
    createdBy: '507f1f77bcf86cd799439014',
    status: OrderStatus.PLACED,
    priority: OrderPriority.MEDIUM,
    orderDate: new Date(),
    items: [
      {
        itemId: '507f1f77bcf86cd799439015',
        itemName: 'Test Item',
        sku: 'SKU001',
        quantity: 5,
        unitPrice: 100,
        totalPrice: 500,
      }
    ],
    subtotal: 500,
    taxAmount: 50,
    shippingCost: 25,
    discountAmount: 0,
    totalAmount: 575,
    currency: 'USD',
    isActive: true,
    save: jest.fn(),
  };

  const mockCreateOrderDto: CreateOrderDto = {
    orderNumber: 'ORD-2024-001',
    vendorId: '507f1f77bcf86cd799439012',
    supplierId: '507f1f77bcf86cd799439013',
    orderDate: '2024-01-01T00:00:00.000Z',
    items: [
      {
        itemId: '507f1f77bcf86cd799439015',
        itemName: 'Test Item',
        sku: 'SKU001',
        quantity: 5,
        unitPrice: 100,
      }
    ],
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    
    mockOrderModel = {
      new: jest.fn().mockReturnValue(mockOrder),
      find: jest.fn().mockReturnValue({
        skip: jest.fn().mockReturnValue({
          limit: jest.fn().mockReturnValue({
            populate: jest.fn().mockReturnValue({
              sort: jest.fn().mockReturnValue({
                exec: jest.fn().mockResolvedValue([])
              })
            })
          })
        }),
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            populate: jest.fn().mockReturnValue({
              sort: jest.fn().mockReturnValue({
                limit: jest.fn().mockReturnValue({
                  exec: jest.fn().mockResolvedValue([])
                })
              })
            })
          })
        }),
        countDocuments: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(0)
        })
      }),
      findById: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            populate: jest.fn().mockReturnValue({
              populate: jest.fn().mockReturnValue({
                exec: jest.fn().mockResolvedValue(mockOrder)
              })
            })
          })
        }),
        exec: jest.fn().mockResolvedValue(mockOrder)
      }),
      findOne: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            populate: jest.fn().mockReturnValue({
              exec: jest.fn().mockResolvedValue(mockOrder)
            })
          })
        })
      }),
      findByIdAndUpdate: jest.fn().mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            populate: jest.fn().mockReturnValue({
              exec: jest.fn().mockResolvedValue(mockOrder)
            })
          })
        })
      }),
      findByIdAndDelete: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockOrder)
      }),
      aggregate: jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue([
          {
            _id: null,
            totalOrders: 1,
            totalRevenue: 575,
            averageOrderValue: 575
          }
        ])
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: getModelToken(Order.name),
          useValue: mockOrderModel,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new order', async () => {
      // Mock findOne to return null (no existing order)
      mockOrderModel.findOne = jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(null)
      });
      
      const result = await service.create(mockCreateOrderDto, '507f1f77bcf86cd799439014');
      
      expect(mockOrderModel.findOne).toHaveBeenCalledWith({ orderNumber: 'ORD-2024-001' });
      expect(mockOrderModel.new).toHaveBeenCalled();
      expect(mockOrder.save).toHaveBeenCalled();
      expect(result).toEqual(mockOrder);
    });

    it('should calculate totals correctly', async () => {
      // Mock findOne to return null (no existing order)
      mockOrderModel.findOne = jest.fn().mockReturnValue({
        exec: jest.fn().mockResolvedValue(null)
      });
      
      const result = await service.create(mockCreateOrderDto, '507f1f77bcf86cd799439014');
      
      expect(result.subtotal).toBe(500);
      expect(result.totalAmount).toBe(575); // 500 + 50 + 25
    });
  });

  describe('findAll', () => {
    it('should return paginated orders', async () => {
      const result = await service.findAll({
        page: 1,
        limit: 10,
      });
      
      expect(mockOrderModel.find).toHaveBeenCalled();
      expect(result).toEqual({
        orders: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0
        }
      });
    });
  });

  describe('findOne', () => {
    it('should return an order by id', async () => {
      const result = await service.findOne('507f1f77bcf86cd799439011');
      
      expect(mockOrderModel.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
      expect(result).toEqual(mockOrder);
    });
  });

  describe('findByOrderNumber', () => {
    it('should return an order by order number', async () => {
      const result = await service.findByOrderNumber('ORD-2024-001');
      
      expect(mockOrderModel.findOne).toHaveBeenCalledWith({ orderNumber: 'ORD-2024-001' });
      expect(result).toEqual(mockOrder);
    });
  });

  describe('update', () => {
    it('should update an order', async () => {
      const updateDto = { notes: 'Updated notes' };
      const result = await service.update('507f1f77bcf86cd799439011', updateDto, '507f1f77bcf86cd799439014');
      
      expect(mockOrderModel.findByIdAndUpdate).toHaveBeenCalledWith(
        '507f1f77bcf86cd799439011',
        updateDto,
        { new: true, runValidators: true }
      );
      expect(result).toEqual(mockOrder);
    });
  });

  describe('updateStatus', () => {
    it('should update order status', async () => {
      const result = await service.updateStatus('507f1f77bcf86cd799439011', OrderStatus.CONFIRMED, '507f1f77bcf86cd799439014', 'Status updated');
      
      expect(mockOrderModel.findByIdAndUpdate).toHaveBeenCalled();
      expect(result).toEqual(mockOrder);
    });
  });

  describe('remove', () => {
    it('should remove an order', async () => {
      await service.remove('507f1f77bcf86cd799439011');
      
      expect(mockOrderModel.findByIdAndDelete).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
    });
  });

  describe('getOrderStats', () => {
    it('should return order statistics', async () => {
      const result = await service.getOrderStats();
      
      expect(mockOrderModel.aggregate).toHaveBeenCalled();
      expect(result).toBeDefined();
    });
  });

  describe('getOrdersByVendor', () => {
    it('should return orders for a specific vendor', async () => {
      const result = await service.getOrdersByVendor('507f1f77bcf86cd799439012');
      
      expect(mockOrderModel.find).toHaveBeenCalledWith({ vendorId: expect.any(Object) });
      expect(result).toBeDefined();
    });
  });

  describe('getOrdersBySupplier', () => {
    it('should return orders for a specific supplier', async () => {
      const result = await service.getOrdersBySupplier('507f1f77bcf86cd799439013');
      
      expect(mockOrderModel.find).toHaveBeenCalledWith({ supplierId: expect.any(Object) });
      expect(result).toBeDefined();
    });
  });


});

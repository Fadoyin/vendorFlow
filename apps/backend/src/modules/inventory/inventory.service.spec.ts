import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { InventoryService } from './inventory.service';
import { Item } from '../../common/schemas/item.schema';
import { AwsService } from '../../common/aws/aws.service';
import { CreateItemDto } from './dto/create-item.dto';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('InventoryService', () => {
  let service: InventoryService;
  let itemModel: Model<Item>;
  let awsService: AwsService;

  const mockItemModel = {
    new: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    find: jest.fn(),
    countDocuments: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    aggregate: jest.fn(),
  };

  const mockAwsService = {
    uploadFile: jest.fn(),
    deleteFile: jest.fn(),
  };

  const mockItem = {
    _id: new Types.ObjectId(),
    sku: 'TEST-SKU-001',
    name: 'Test Item',
    category: 'raw_materials',
    unitOfMeasure: 'piece',
    pricing: {
      costPrice: 10.99,
      currency: 'USD',
    },
    inventory: {
      currentStock: 100,
      reorderPoint: 20,
      reorderQuantity: 50,
      stockUnit: 'piece',
    },
    tenantId: new Types.ObjectId(),
    createdBy: new Types.ObjectId(),
    updatedBy: new Types.ObjectId(),
    isDeleted: false,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InventoryService,
        {
          provide: getModelToken(Item.name),
          useValue: mockItemModel,
        },
        {
          provide: AwsService,
          useValue: mockAwsService,
        },
      ],
    }).compile();

    service = module.get<InventoryService>(InventoryService);
    itemModel = module.get<Model<Item>>(getModelToken(Item.name));
    awsService = module.get<AwsService>(AwsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new item successfully', async () => {
      const createItemDto: CreateItemDto = {
        sku: 'TEST-SKU-001',
        name: 'Test Item',
        category: 'raw_materials',
        unitOfMeasure: 'piece',
        pricing: {
          costPrice: 10.99,
          currency: 'USD',
        },
        inventory: {
          currentStock: 100,
          reorderPoint: 20,
          reorderQuantity: 50,
          stockUnit: 'piece',
        },
      };

      const mockNewItem = {
        ...createItemDto,
        tenantId: new Types.ObjectId(),
        createdBy: new Types.ObjectId(),
        updatedBy: new Types.ObjectId(),
        save: jest.fn().mockResolvedValue(mockItem),
      };

      mockItemModel.new.mockReturnValue(mockNewItem);
      mockItemModel.findOne.mockResolvedValue(null);

      const result = await service.create(createItemDto, 'tenant123', 'user123');

      expect(result).toEqual(mockItem);
      expect(mockItemModel.new).toHaveBeenCalledWith({
        ...createItemDto,
        tenantId: expect.any(Types.ObjectId),
        createdBy: expect.any(Types.ObjectId),
        updatedBy: expect.any(Types.ObjectId),
        'inventory.availableStock': 100,
        'inventory.remainingQuantity': 100,
      });
    });

    it('should throw ConflictException if SKU already exists', async () => {
      const createItemDto: CreateItemDto = {
        sku: 'EXISTING-SKU',
        name: 'Test Item',
        category: 'raw_materials',
        unitOfMeasure: 'piece',
        pricing: {
          costPrice: 10.99,
          currency: 'USD',
        },
        inventory: {
          currentStock: 100,
          reorderPoint: 20,
          reorderQuantity: 50,
          stockUnit: 'piece',
        },
      };

      mockItemModel.findOne.mockResolvedValue(mockItem);

      await expect(
        service.create(createItemDto, 'tenant123', 'user123')
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findOne', () => {
    it('should return an item by ID', async () => {
      const itemId = 'item123';
      const tenantId = 'tenant123';

      mockItemModel.findOne.mockResolvedValue(mockItem);

      const result = await service.findOne(itemId, tenantId);

      expect(result).toEqual(mockItem);
      expect(mockItemModel.findOne).toHaveBeenCalledWith({
        _id: new Types.ObjectId(itemId),
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
      });
    });

    it('should throw NotFoundException if item not found', async () => {
      const itemId = 'nonexistent';
      const tenantId = 'tenant123';

      mockItemModel.findOne.mockResolvedValue(null);

      await expect(service.findOne(itemId, tenantId)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAll', () => {
    it('should return paginated items with filters', async () => {
      const tenantId = 'tenant123';
      const query = { page: 1, limit: 10, search: 'test' };

      const mockItems = [mockItem];
      const mockTotal = 1;

      mockItemModel.find.mockReturnValue({
        sort: jest.fn().mockReturnValue({
          skip: jest.fn().mockReturnValue({
            limit: jest.fn().mockReturnValue({
              populate: jest.fn().mockReturnValue({
                exec: jest.fn().mockResolvedValue(mockItems),
              }),
            }),
          }),
        }),
      });
      mockItemModel.countDocuments.mockResolvedValue(mockTotal);

      const result = await service.findAll(tenantId, query);

      expect(result).toEqual({ items: mockItems, total: mockTotal });
    });
  });

  describe('updateStock', () => {
    it('should update stock level for receipt', async () => {
      const itemId = 'item123';
      const tenantId = 'tenant123';
      const userId = 'user123';
      const stockUpdate = { quantity: 50, type: 'receipt' as const };

      const mockItemWithStock = {
        ...mockItem,
        inventory: {
          ...mockItem.inventory,
          currentStock: 100,
          reservedStock: 10,
        },
      };

      mockItemModel.findOne.mockResolvedValue(mockItemWithStock);
      mockItemModel.findByIdAndUpdate.mockResolvedValue({
        ...mockItemWithStock,
        inventory: {
          ...mockItemWithStock.inventory,
          currentStock: 150,
          availableStock: 140,
        },
      });

      const result = await service.updateStock(itemId, stockUpdate, tenantId, userId);

      expect(result.inventory.currentStock).toBe(150);
      expect(result.inventory.availableStock).toBe(140);
    });

    it('should throw BadRequestException for insufficient stock on issue', async () => {
      const itemId = 'item123';
      const tenantId = 'tenant123';
      const userId = 'user123';
      const stockUpdate = { quantity: 200, type: 'issue' as const };

      const mockItemWithStock = {
        ...mockItem,
        inventory: {
          ...mockItem.inventory,
          currentStock: 100,
          reservedStock: 10,
        },
      };

      mockItemModel.findOne.mockResolvedValue(mockItemWithStock);

      await expect(
        service.updateStock(itemId, stockUpdate, tenantId, userId)
      ).rejects.toThrow('Insufficient stock for issue');
    });
  });

  describe('getInventoryStats', () => {
    it('should return inventory statistics', async () => {
      const tenantId = 'tenant123';

      const mockStats = [{
        totalItems: 1,
        totalStockValue: 1099,
        lowStockItems: 0,
        outOfStockItems: 0,
        avgStockLevel: 100,
      }];

      const mockCategoryStats = [{
        _id: 'raw_materials',
        count: 1,
        totalStock: 100,
        avgStock: 100,
      }];

      const mockLocationStats = [{
        _id: 'Warehouse A',
        count: 1,
        totalStock: 100,
      }];

      mockItemModel.aggregate
        .mockResolvedValueOnce(mockStats)
        .mockResolvedValueOnce(mockCategoryStats)
        .mockResolvedValueOnce(mockLocationStats);

      const result = await service.getInventoryStats(tenantId);

      expect(result.overview).toEqual(mockStats[0]);
      expect(result.byCategory).toEqual(mockCategoryStats);
      expect(result.byLocation).toEqual(mockLocationStats);
    });
  });
});

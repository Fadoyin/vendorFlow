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

  // Create a mock model with chainable methods
  const createChainableMock = (returnValue: any) => ({
    populate: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    exec: jest.fn().mockResolvedValue(returnValue),
  });

  const mockItemModel = {
    findOne: jest.fn(),
    find: jest.fn(),
    countDocuments: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    aggregate: jest.fn(),
    create: jest.fn(),
  };

  // Mock constructor for new items
  const MockItemConstructor = jest.fn().mockImplementation((data) => ({
    ...data,
    save: jest.fn().mockResolvedValue(mockItem),
  }));

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InventoryService,
        {
          provide: getModelToken(Item.name),
          useValue: MockItemConstructor,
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

    // Set up the mock model methods on the constructor
    Object.assign(MockItemConstructor, mockItemModel);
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
        description: 'A test item for testing',
        category: 'equipment',
        unitOfMeasure: 'piece',
        tags: ['test', 'sample'],
        brand: 'Test Brand',
        model: 'Test Model',
        manufacturer: 'Test Manufacturer',
        countryOfOrigin: 'Test Country',
        barcode: '123456789',
        // Flattened pricing fields
        costPrice: 100.50,
        currency: 'USD',
        // Flattened inventory fields
        currentStock: 50,
        reorderPoint: 10,
        reorderQuantity: 25,
        stockUnit: 'piece',
        isSerialized: false,
        isLotTracked: false,
      };

      const tenantId = new Types.ObjectId().toString();
      const userId = new Types.ObjectId().toString();

      // Mock findOne to return null (no existing item)
      mockItemModel.findOne.mockResolvedValue(null);

      const result = await service.create(createItemDto, tenantId, userId);

      expect(result).toEqual(mockItem);
      expect(MockItemConstructor).toHaveBeenCalledWith(
        expect.objectContaining({
          ...createItemDto,
          tenantId: expect.any(Types.ObjectId),
          createdBy: expect.any(Types.ObjectId),
          updatedBy: expect.any(Types.ObjectId),
        }),
      );
    });

    it('should throw ConflictException if SKU already exists', async () => {
      const createItemDto: CreateItemDto = {
        sku: 'TEST-SKU-002',
        name: 'Another Test Item',
        description: 'Another test item for testing',
        category: 'supplies',
        unitOfMeasure: 'box',
        tags: ['test', 'another'],
        brand: 'Another Brand',
        model: 'Another Model',
        manufacturer: 'Another Manufacturer',
        countryOfOrigin: 'Another Country',
        barcode: '987654321',
        // Flattened pricing fields
        costPrice: 75.25,
        currency: 'EUR',
        // Flattened inventory fields
        currentStock: 30,
        reorderPoint: 5,
        reorderQuantity: 15,
        stockUnit: 'box',
        isSerialized: true,
        isLotTracked: true,
      };

      const tenantId = new Types.ObjectId().toString();
      const userId = new Types.ObjectId().toString();

      // Mock findOne to return existing item
      mockItemModel.findOne.mockResolvedValue(mockItem);

      await expect(
        service.create(createItemDto, tenantId, userId),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findOne', () => {
    it('should return an item by ID', async () => {
      const itemId = new Types.ObjectId().toString();
      const tenantId = new Types.ObjectId().toString();

      // Mock findOne with chainable methods
      mockItemModel.findOne.mockReturnValue(createChainableMock(mockItem));

      const result = await service.findOne(itemId, tenantId);

      expect(result).toEqual(mockItem);
      expect(mockItemModel.findOne).toHaveBeenCalledWith({
        _id: new Types.ObjectId(itemId),
        tenantId: new Types.ObjectId(tenantId),
        isDeleted: false,
      });
    });

    it('should throw NotFoundException if item not found', async () => {
      const itemId = new Types.ObjectId().toString();
      const tenantId = new Types.ObjectId().toString();

      // Mock findOne to return null
      mockItemModel.findOne.mockReturnValue(createChainableMock(null));

      await expect(service.findOne(itemId, tenantId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findAll', () => {
    it('should return paginated items with filters', async () => {
      const tenantId = new Types.ObjectId().toString();
      const query = { page: 1, limit: 10, search: 'test' };

      const mockItems = [mockItem];
      const mockTotal = 1;

      // Mock find with chainable methods
      mockItemModel.find.mockReturnValue(createChainableMock(mockItems));
      mockItemModel.countDocuments.mockResolvedValue(mockTotal);

      const result = await service.findAll(tenantId, query);

      expect(result).toEqual({ items: mockItems, total: mockTotal });
    });
  });

  describe('updateStock', () => {
    it('should update stock level for receipt', async () => {
      const itemId = new Types.ObjectId().toString();
      const tenantId = new Types.ObjectId().toString();
      const userId = new Types.ObjectId().toString();
      const stockUpdate = { quantity: 50, type: 'receipt' as const };

      const mockItemWithStock = {
        ...mockItem,
        inventory: {
          ...mockItem.inventory,
          currentStock: 100,
          reservedStock: 10,
        },
      };

      // Mock findOne to return item with stock
      mockItemModel.findOne.mockReturnValue(
        createChainableMock(mockItemWithStock),
      );

      // Mock findByIdAndUpdate to return updated item
      mockItemModel.findByIdAndUpdate.mockResolvedValue({
        ...mockItemWithStock,
        inventory: {
          ...mockItemWithStock.inventory,
          currentStock: 150,
          availableStock: 140,
        },
      });

      const result = await service.updateStock(
        itemId,
        stockUpdate,
        tenantId,
        userId,
      );

      expect(result.inventory.currentStock).toBe(150);
      expect(result.inventory.availableStock).toBe(140);
    });

    it('should throw BadRequestException for insufficient stock on issue', async () => {
      const itemId = new Types.ObjectId().toString();
      const tenantId = new Types.ObjectId().toString();
      const userId = new Types.ObjectId().toString();
      const stockUpdate = { quantity: 200, type: 'issue' as const };

      const mockItemWithStock = {
        ...mockItem,
        inventory: {
          ...mockItem.inventory,
          currentStock: 100,
          reservedStock: 10,
          availableStock: 90,
        },
      };

      // Mock findOne to return item with insufficient stock
      mockItemModel.findOne.mockReturnValue(
        createChainableMock(mockItemWithStock),
      );

      await expect(
        service.updateStock(itemId, stockUpdate, tenantId, userId),
      ).rejects.toThrow('Insufficient stock for issue');
    });
  });

  describe('getInventoryStats', () => {
    it('should return inventory statistics', async () => {
      const tenantId = new Types.ObjectId().toString();

      const mockStats = [
        {
          totalItems: 1,
          totalStockValue: 1099,
          lowStockItems: 0,
          outOfStockItems: 0,
          avgStockLevel: 100,
        },
      ];

      const mockCategoryStats = [
        {
          _id: 'raw_materials',
          count: 1,
          totalStock: 100,
          avgStock: 100,
        },
      ];

      const mockLocationStats = [
        {
          _id: 'Warehouse A',
          count: 1,
          totalStock: 100,
        },
      ];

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

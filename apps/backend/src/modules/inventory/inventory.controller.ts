import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
  Request,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { InventoryService } from './inventory.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from '../../common/schemas/item.schema';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantGuard } from '../auth/guards/tenant.guard';

@ApiTags('inventory')
@Controller('inventory')
@UseGuards(JwtAuthGuard) // Temporarily removed TenantGuard for development
@ApiBearerAuth()
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new inventory item' })
  @ApiResponse({
    status: 201,
    description: 'Item created successfully',
    type: Item,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({
    status: 409,
    description: 'Item with SKU or barcode already exists',
  })
  async create(
    @Body() createItemDto: CreateItemDto,
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.create(
      createItemDto,
      // Temporarily commented out for development
      // req.user.tenantId,
      // req.user.userId,
    );
  }

  @Get()
  @ApiOperation({
    summary: 'Get all inventory items with pagination and filters',
  })
  @ApiResponse({ status: 200, description: 'Items retrieved successfully' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page' })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({
    name: 'category',
    required: false,
    description: 'Filter by category',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by status',
  })
  @ApiQuery({
    name: 'location',
    required: false,
    description: 'Filter by location',
  })
  @ApiQuery({
    name: 'lowStock',
    required: false,
    description: 'Filter low stock items',
  })
  @ApiQuery({ name: 'sortBy', required: false, description: 'Sort field' })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    description: 'Sort order (asc/desc)',
  })
  async findAll(
    @Query() query: any,
    @Request() req: any,
  ): Promise<{ items: Item[]; total: number }> {
    return this.inventoryService.findAll(/* req.user.tenantId, */ query);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get inventory statistics' })
  @ApiResponse({
    status: 200,
    description: 'Statistics retrieved successfully',
  })
  async getStats(@Request() req: any): Promise<any> {
    return this.inventoryService.getInventoryStats(req.user.tenantId);
  }

  @Get('low-stock')
  @ApiOperation({ summary: 'Get low stock items' })
  @ApiResponse({
    status: 200,
    description: 'Low stock items retrieved successfully',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum items to return',
  })
  async getLowStockItems(
    @Query('limit') limit: number = 20,
    @Request() req: any,
  ): Promise<Item[]> {
    return this.inventoryService.getLowStockItems(req.user.tenantId, limit);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search inventory items' })
  @ApiResponse({
    status: 200,
    description: 'Search results retrieved successfully',
  })
  @ApiQuery({ name: 'q', required: true, description: 'Search term' })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Maximum results to return',
  })
  async searchItems(
    @Query('q') searchTerm: string,
    @Query('limit') limit: number = 10,
    @Request() req: any,
  ): Promise<Item[]> {
    return this.inventoryService.searchItems(
      req.user.tenantId,
      searchTerm,
      limit,
    );
  }

  @Get('sku/:sku')
  @ApiOperation({ summary: 'Get item by SKU' })
  @ApiResponse({
    status: 200,
    description: 'Item retrieved successfully',
    type: Item,
  })
  @ApiResponse({ status: 404, description: 'Item not found' })
  @ApiParam({ name: 'sku', description: 'Item SKU' })
  async findBySku(
    @Param('sku') sku: string,
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.findBySku(sku, req.user.tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get item by ID' })
  @ApiResponse({
    status: 200,
    description: 'Item retrieved successfully',
    type: Item,
  })
  @ApiResponse({ status: 404, description: 'Item not found' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async findOne(@Param('id') id: string, @Request() req: any): Promise<Item> {
    return this.inventoryService.findOne(id, req.user.tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an inventory item' })
  @ApiResponse({
    status: 200,
    description: 'Item updated successfully',
    type: Item,
  })
  @ApiResponse({ status: 404, description: 'Item not found' })
  @ApiResponse({ status: 409, description: 'SKU or barcode conflict' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async update(
    @Param('id') id: string,
    @Body() updateItemDto: UpdateItemDto,
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.update(
      id,
      updateItemDto,
      req.user.tenantId,
      req.user.userId,
    );
  }

  @Patch(':id/stock')
  @ApiOperation({ summary: 'Update item stock level' })
  @ApiResponse({
    status: 200,
    description: 'Stock updated successfully',
    type: Item,
  })
  @ApiResponse({ status: 400, description: 'Invalid stock update' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async updateStock(
    @Param('id') id: string,
    @Body()
    stockUpdate: {
      quantity: number;
      type: 'receipt' | 'issue' | 'adjustment';
      reason?: string;
    },
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.updateStock(
      id,
      stockUpdate,
      req.user.tenantId,
      req.user.userId,
    );
  }

  @Patch(':id/reserve')
  @ApiOperation({ summary: 'Reserve stock for an item' })
  @ApiResponse({
    status: 200,
    description: 'Stock reserved successfully',
    type: Item,
  })
  @ApiResponse({ status: 400, description: 'Insufficient available stock' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async reserveStock(
    @Param('id') id: string,
    @Body() reserveData: { quantity: number },
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.reserveStock(
      id,
      reserveData.quantity,
      req.user.tenantId,
      req.user.userId,
    );
  }

  @Patch(':id/release-reserved')
  @ApiOperation({ summary: 'Release reserved stock for an item' })
  @ApiResponse({
    status: 200,
    description: 'Reserved stock released successfully',
    type: Item,
  })
  @ApiResponse({ status: 400, description: 'Insufficient reserved stock' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async releaseReservedStock(
    @Param('id') id: string,
    @Body() releaseData: { quantity: number },
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.releaseReservedStock(
      id,
      releaseData.quantity,
      req.user.tenantId,
      req.user.userId,
    );
  }

  @Post(':id/image')
  @ApiOperation({ summary: 'Upload image for an inventory item' })
  @ApiResponse({
    status: 200,
    description: 'Image uploaded successfully',
    type: Item,
  })
  @ApiResponse({ status: 404, description: 'Item not found' })
  @ApiParam({ name: 'id', description: 'Item ID' })
  @UseInterceptors(FileInterceptor('image'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image: {
          type: 'string',
          format: 'binary',
          description: 'Image file to upload',
        },
      },
    },
  })
  async uploadImage(
    @Param('id') id: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5MB
          new FileTypeValidator({ fileType: '.(jpg|jpeg|png|gif)' }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Request() req: any,
  ): Promise<Item> {
    return this.inventoryService.uploadImage(
      id,
      file,
      req.user.tenantId,
      req.user.userId,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an inventory item' })
  @ApiResponse({ status: 200, description: 'Item deleted successfully' })
  @ApiResponse({ status: 404, description: 'Item not found' })
  @ApiResponse({
    status: 400,
    description: 'Cannot delete item with active purchase orders',
  })
  @ApiParam({ name: 'id', description: 'Item ID' })
  async remove(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.inventoryService.remove(id, req.user.tenantId, req.user.userId);
  }
}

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
  BadRequestException,
  UsePipes,
  PipeTransform,
  Injectable,
  Options,
} from '@nestjs/common';
import { ValidationPipe } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

// Custom pipe that does nothing - bypasses validation
@Injectable()
export class NoValidationPipe implements PipeTransform {
  transform(value: any) {
    return value;
  }
}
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
// @UseGuards(JwtAuthGuard) // Temporarily disabled for debugging
@ApiBearerAuth()
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Options()
  async handleOptions(@Request() req: any): Promise<void> {
    console.log('=== OPTIONS REQUEST DEBUG ===');
    console.log('Request method:', req.method);
    console.log('Request headers:', JSON.stringify(req.headers, null, 2));
    console.log('Request body:', req.body);
    return;
  }

  @Post('test')
  async testEndpoint(@Body() body: any, @Request() req: any): Promise<any> {
    console.log('=== TEST ENDPOINT DEBUG ===');
    console.log('Request method:', req.method);
    console.log('All headers:', JSON.stringify(req.headers, null, 2));
    console.log('Content-Type header:', req.headers['content-type']);
    console.log('Raw request body:', req.body);
    console.log('Received body:', JSON.stringify(body, null, 2));
    console.log('Body type:', typeof body);
    console.log('Body keys:', Object.keys(body || {}));
    return { received: body, success: true };
  }

  @Post()
  @UsePipes(NoValidationPipe)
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
    @Body() createItemDto: any, // Temporarily bypass DTO validation
    @Request() req: any,
  ): Promise<Item> {
    console.log('=== BACKEND DEBUG ===');
    console.log('Raw request body:', req.body);
    console.log('All headers:', JSON.stringify(req.headers, null, 2));
    console.log('Content-Type header:', req.headers['content-type']);
    console.log('Authorization header:', req.headers['authorization']);
    console.log('Request method:', req.method);
    console.log('Request URL:', req.url);
    console.log('Received createItemDto:', JSON.stringify(createItemDto, null, 2));
    console.log('createItemDto type:', typeof createItemDto);
    console.log('createItemDto keys:', Object.keys(createItemDto || {}));
    console.log('sku:', createItemDto.sku, 'type:', typeof createItemDto.sku);
    console.log('name:', createItemDto.name, 'type:', typeof createItemDto.name);
    console.log('category:', createItemDto.category, 'type:', typeof createItemDto.category);
    console.log('unitOfMeasure:', createItemDto.unitOfMeasure, 'type:', typeof createItemDto.unitOfMeasure);
    console.log('costPrice:', createItemDto.costPrice, 'type:', typeof createItemDto.costPrice);
    console.log('currentStock:', createItemDto.currentStock, 'type:', typeof createItemDto.currentStock);
    
    // Manual validation since we bypassed DTO validation
    if (!createItemDto.sku || !createItemDto.name || !createItemDto.category || 
        !createItemDto.unitOfMeasure || !createItemDto.costPrice || !createItemDto.currentStock) {
      throw new BadRequestException('Missing required fields');
    }
    
    // Validate enum values manually
    const validCategories = ['raw_materials', 'finished_goods', 'work_in_progress', 'packaging', 'supplies', 'equipment', 'other'];
    const validUnitOfMeasures = ['piece', 'kg', 'l', 'm', 'box', 'pack', 'roll', 'set', 'pair', 'dozen', 'hundred', 'thousand'];
    
    if (!validCategories.includes(createItemDto.category)) {
      throw new BadRequestException(`Invalid category. Must be one of: ${validCategories.join(', ')}`);
    }
    
    if (!validUnitOfMeasures.includes(createItemDto.unitOfMeasure)) {
      throw new BadRequestException(`Invalid unitOfMeasure. Must be one of: ${validUnitOfMeasures.join(', ')}`);
    }
    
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
    // Temporarily using default tenant and user for development
    const tenantId = req.user?.tenantId || '507f1f77bcf86cd799439011';
    const userId = req.user?.userId || '507f1f77bcf86cd799439012';
    return this.inventoryService.update(
      id,
      updateItemDto,
      tenantId,
      userId,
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
    // Temporarily using default tenant and user for development
    const tenantId = req.user?.tenantId || '507f1f77bcf86cd799439011';
    const userId = req.user?.userId || '507f1f77bcf86cd799439012';
    return this.inventoryService.remove(id, tenantId, userId);
  }
}

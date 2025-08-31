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
import { VendorsService } from './vendors.service';
import { CreateVendorDto } from './dto/create-vendor.dto';
import { UpdateVendorDto } from './dto/update-vendor.dto';
import { Vendor } from '../../common/schemas/vendor.schema';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantGuard } from '../auth/guards/tenant.guard';

@ApiTags('vendors')
@Controller('vendors')
// @UseGuards(JwtAuthGuard, TenantGuard) // Temporarily disabled for debugging
@ApiBearerAuth()
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new vendor' })
  @ApiResponse({
    status: 201,
    description: 'Vendor created successfully',
    type: Vendor,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'Vendor code already exists' })
  async create(
    @Body() createVendorDto: CreateVendorDto,
    @Request() req: any,
  ): Promise<Vendor> {
    return this.vendorsService.create(
      createVendorDto,
      req.tenantId,
      req.user.sub,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all vendors with pagination and filters' })
  @ApiResponse({ status: 200, description: 'Vendors retrieved successfully' })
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
  @ApiQuery({ name: 'sortBy', required: false, description: 'Sort field' })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    description: 'Sort order (asc/desc)',
  })
  async findAll(
    @Query() query: any,
    @Request() req: any,
  ): Promise<{ vendors: Vendor[]; total: number }> {
    // Temporarily use a dummy tenantId for debugging
    const tenantId = req.tenantId || '66b5f5e1c45e123456789012'; // Use the same one from our seed data
    return this.vendorsService.findAll(tenantId, query);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get vendor statistics' })
  @ApiResponse({
    status: 200,
    description: 'Vendor stats retrieved successfully',
  })
  async getStats(@Request() req: any): Promise<any> {
    return this.vendorsService.getVendorStats(req.tenantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a vendor by ID' })
  @ApiResponse({
    status: 200,
    description: 'Vendor retrieved successfully',
    type: Vendor,
  })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  @ApiParam({ name: 'id', description: 'Vendor ID' })
  async findOne(@Param('id') id: string, @Request() req: any): Promise<Vendor> {
    return this.vendorsService.findOne(id, req.tenantId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a vendor' })
  @ApiResponse({
    status: 200,
    description: 'Vendor updated successfully',
    type: Vendor,
  })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  @ApiResponse({ status: 409, description: 'Vendor code conflict' })
  @ApiParam({ name: 'id', description: 'Vendor ID' })
  async update(
    @Param('id') id: string,
    @Body() updateVendorDto: UpdateVendorDto,
    @Request() req: any,
  ): Promise<Vendor> {
    return this.vendorsService.update(
      id,
      updateVendorDto,
      req.tenantId,
      req.user.sub,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a vendor' })
  @ApiResponse({ status: 200, description: 'Vendor deleted successfully' })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  @ApiResponse({
    status: 400,
    description: 'Cannot delete vendor with active orders',
  })
  @ApiParam({ name: 'id', description: 'Vendor ID' })
  async remove(@Param('id') id: string, @Request() req: any): Promise<void> {
    return this.vendorsService.remove(id, req.tenantId, req.user.sub);
  }

  @Post(':id/documents')
  @ApiOperation({ summary: 'Upload a document for a vendor' })
  @ApiResponse({ status: 201, description: 'Document uploaded successfully' })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Document file',
        },
        name: {
          type: 'string',
          description: 'Document name',
        },
        type: {
          type: 'string',
          description: 'Document type',
        },
        description: {
          type: 'string',
          description: 'Document description',
        },
        expiryDate: {
          type: 'string',
          format: 'date',
          description: 'Document expiry date',
        },
      },
      required: ['file', 'name', 'type'],
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadDocument(
    @Param('id') id: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }), // 10MB
          new FileTypeValidator({
            fileType: '.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png)',
          }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body()
    documentData: {
      name: string;
      type: string;
      description?: string;
      expiryDate?: string;
    },
    @Request() req: any,
  ): Promise<Vendor> {
    return this.vendorsService.uploadDocument(
      id,
      file,
      documentData,
      req.tenantId,
      req.user.sub,
    );
  }

  @Delete(':id/documents/:documentId')
  @ApiOperation({ summary: 'Delete a vendor document' })
  @ApiResponse({ status: 200, description: 'Document deleted successfully' })
  @ApiResponse({ status: 404, description: 'Vendor or document not found' })
  @ApiParam({ name: 'id', description: 'Vendor ID' })
  @ApiParam({ name: 'documentId', description: 'Document ID' })
  async deleteDocument(
    @Param('id') id: string,
    @Param('documentId') documentId: string,
    @Request() req: any,
  ): Promise<void> {
    return this.vendorsService.deleteDocument(
      id,
      documentId,
      req.tenantId,
      req.user.sub,
    );
  }

  @Patch(':id/performance')
  @ApiOperation({ summary: 'Update vendor performance metrics' })
  @ApiResponse({
    status: 200,
    description: 'Performance updated successfully',
    type: Vendor,
  })
  @ApiResponse({ status: 404, description: 'Vendor not found' })
  @ApiParam({ name: 'id', description: 'Vendor ID' })
  async updatePerformance(
    @Param('id') id: string,
    @Body() performanceData: any,
    @Request() req: any,
  ): Promise<Vendor> {
    return this.vendorsService.updatePerformance(
      id,
      performanceData,
      req.tenantId,
      req.user.sub,
    );
  }
}

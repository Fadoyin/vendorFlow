import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { InventoryService } from '../modules/inventory/inventory.service';
import { VendorsService } from '../modules/vendors/vendors.service';
import { UsersService } from '../modules/users/users.service';

async function seedData() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const inventoryService = app.get(InventoryService);
  const vendorsService = app.get(VendorsService);
  const usersService = app.get(UsersService);

  console.log('🌱 Starting data seeding...');

  // Default tenant and user IDs for demo
  const tenantId = 'demo-tenant';
  const userId = 'demo-user';

  // Sample vendors
  const vendors = [
    {
      name: 'Fresh Produce Co.',
      vendorCode: 'FPC001',
      category: 'raw_materials',
      address: {
        street: '123 Farm Road',
        city: 'Farmville',
        state: 'CA',
        zipCode: '12345',
        country: 'USA',
      },
      contacts: [
        {
          name: 'John Smith',
          email: 'john@freshproduce.com',
          phone: '555-0101',
          isPrimary: true,
        },
      ],
      rating: 4.5,
      status: 'active',
    },
    {
      name: 'Quality Meats Ltd.',
      vendorCode: 'QML002',
      category: 'raw_materials',
      address: {
        street: '456 Meat Market St',
        city: 'Butcherville',
        state: 'TX',
        zipCode: '67890',
        country: 'USA',
      },
      contacts: [
        {
          name: 'Jane Doe',
          email: 'jane@qualitymeats.com',
          phone: '555-0202',
          isPrimary: true,
        },
      ],
      rating: 4.8,
      status: 'active',
    },
    {
      name: 'Dairy Best Suppliers',
      vendorCode: 'DBS003',
      category: 'raw_materials',
      address: {
        street: '789 Dairy Lane',
        city: 'Milktown',
        state: 'WI',
        zipCode: '54321',
        country: 'USA',
      },
      contacts: [
        {
          name: 'Bob Johnson',
          email: 'bob@dairybest.com',
          phone: '555-0303',
          isPrimary: true,
        },
      ],
      rating: 4.2,
      status: 'active',
    },
  ];

  // Sample inventory items
  const items = [
    {
      sku: 'PROD-001',
      name: 'Fresh Tomatoes',
      category: 'raw_materials',
      unitOfMeasure: 'kg',
      description: 'Fresh red tomatoes for cooking',
      pricing: {
        costPrice: 2.5,
        sellingPrice: 4.0,
        currency: 'USD',
      },
      inventory: {
        currentStock: 500,
        reorderPoint: 100,
        reorderQuantity: 200,
        stockUnit: 'kg',
        location: 'Warehouse A',
      },
    },
    {
      sku: 'PROD-002',
      name: 'Ground Beef',
      category: 'raw_materials',
      unitOfMeasure: 'kg',
      description: 'Premium ground beef, 80/20 blend',
      pricing: {
        costPrice: 8.0,
        sellingPrice: 12.0,
        currency: 'USD',
      },
      inventory: {
        currentStock: 200,
        reorderPoint: 50,
        reorderQuantity: 100,
        stockUnit: 'kg',
        location: 'Cold Storage B',
      },
    },
    {
      sku: 'PROD-003',
      name: 'Mozzarella Cheese',
      category: 'raw_materials',
      unitOfMeasure: 'kg',
      description: 'Fresh mozzarella cheese',
      pricing: {
        costPrice: 6.5,
        sellingPrice: 10.0,
        currency: 'USD',
      },
      inventory: {
        currentStock: 150,
        reorderPoint: 30,
        reorderQuantity: 60,
        stockUnit: 'kg',
        location: 'Cold Storage A',
      },
    },
    {
      sku: 'PROD-004',
      name: 'Olive Oil',
      category: 'raw_materials',
      unitOfMeasure: 'liter',
      description: 'Extra virgin olive oil',
      pricing: {
        costPrice: 12.0,
        sellingPrice: 18.0,
        currency: 'USD',
      },
      inventory: {
        currentStock: 100,
        reorderPoint: 20,
        reorderQuantity: 40,
        stockUnit: 'liter',
        location: 'Warehouse A',
      },
    },
    {
      sku: 'PROD-005',
      name: 'All-Purpose Flour',
      category: 'raw_materials',
      unitOfMeasure: 'kg',
      description: 'High-quality all-purpose flour',
      pricing: {
        costPrice: 1.2,
        sellingPrice: 2.0,
        currency: 'USD',
      },
      inventory: {
        currentStock: 300,
        reorderPoint: 60,
        reorderQuantity: 120,
        stockUnit: 'kg',
        location: 'Warehouse B',
      },
    },
  ];

  try {
    // Create vendors
    console.log('Creating vendors...');
    for (const vendor of vendors) {
      try {
        await vendorsService.create(vendor, tenantId, userId);
        console.log(`✅ Created vendor: ${vendor.name}`);
      } catch (error) {
        console.log(`⚠️  Vendor ${vendor.name} might already exist`);
      }
    }

    // Create inventory items
    console.log('\nCreating inventory items...');
    for (const item of items) {
      try {
        await inventoryService.create(item, tenantId, userId);
        console.log(`✅ Created item: ${item.name}`);
      } catch (error) {
        console.log(`⚠️  Item ${item.name} might already exist`);
      }
    }

    console.log('\n🎉 Sample data seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await app.close();
  }
}

seedData();

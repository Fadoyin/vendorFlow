const { MongoClient } = require('mongodb');

async function fixAdminUser() {
  const client = new MongoClient('mongodb://admin:password123@mongodb:27017/vendor_management?authSource=admin');
  
  try {
    await client.connect();
    console.log('Connected to database');
    
    const db = client.db();
    
    const result = await db.collection('users').updateOne(
      { email: 'admin@demo-food.com' },
      { 
        $set: { 
          status: 'active',
          role: 'admin',
          isActive: true
        } 
      }
    );
    
    console.log('Admin user updated:', result.modifiedCount, 'documents modified');
    
    // Verify the update
    const user = await db.collection('users').findOne({ email: 'admin@demo-food.com' });
    console.log('Updated user:', {
      email: user.email,
      role: user.role,
      status: user.status,
      isActive: user.isActive
    });
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

fixAdminUser();

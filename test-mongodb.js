#!/usr/bin/env node

const { MongoClient } = require('mongodb');
require('dotenv').config();

async function testMongoDBConnection() {
  console.log('🔍 Testing MongoDB Connection...');
  console.log('================================\n');

  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.log('❌ MONGODB_URI not found in .env file');
    console.log('Please set up your .env file first');
    return;
  }

  console.log('📡 Connection String:', uri.replace(/\/\/.*@/, '//***:***@'));
  console.log('');

  try {
    const client = new MongoClient(uri);
    
    console.log('🔄 Connecting to MongoDB...');
    await client.connect();
    
    console.log('✅ Successfully connected to MongoDB!');
    
    // Test database operations
    const db = client.db();
    const collections = await db.listCollections().toArray();
    
    console.log('📊 Database:', db.databaseName);
    console.log('📁 Collections found:', collections.length);
    
    if (collections.length > 0) {
      console.log('   Collections:', collections.map(c => c.name).join(', '));
    }
    
    // Test creating a test collection
    const testCollection = db.collection('connection-test');
    await testCollection.insertOne({ 
      test: true, 
      timestamp: new Date(),
      message: 'MongoDB connection test successful!' 
    });
    
    console.log('✍️  Test write operation successful!');
    
    // Clean up test data
    await testCollection.deleteOne({ test: true });
    console.log('🧹 Test data cleaned up');
    
    await client.close();
    console.log('🔌 Connection closed');
    
    console.log('\n🎉 MongoDB connection test PASSED!');
    console.log('Your backend is ready to use MongoDB.');
    
  } catch (error) {
    console.log('❌ MongoDB connection test FAILED!');
    console.log('Error:', error.message);
    console.log('');
    console.log('🔧 Troubleshooting:');
    console.log('1. Check your connection string in .env file');
    console.log('2. Verify MongoDB is running (local) or accessible (Atlas)');
    console.log('3. Check network/firewall settings');
    console.log('4. Verify username/password if using Atlas');
    console.log('');
    console.log('📖 See MONGODB_SETUP_GUIDE.md for detailed setup instructions');
  }
}

// Run the test
testMongoDBConnection();

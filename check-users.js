#!/usr/bin/env node

const { MongoClient } = require('mongodb');
require('dotenv').config();

async function checkUsers() {
  console.log('🔍 Checking MongoDB Users Collection...');
  console.log('=====================================\n');

  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.log('❌ MONGODB_URI not found in .env file');
    return;
  }

  try {
    const client = new MongoClient(uri, {
      ssl: true,
      tls: true,
      tlsAllowInvalidCertificates: true,
      tlsAllowInvalidHostnames: true
    });
    
    console.log('🔄 Connecting to MongoDB...');
    await client.connect();
    
    console.log('✅ Successfully connected to MongoDB!');
    
    const db = client.db('vendor_management');
    const usersCollection = db.collection('users');
    
    // Get total user count
    const totalUsers = await usersCollection.countDocuments();
    console.log(`📊 Total Users in Database: ${totalUsers}\n`);
    
    if (totalUsers === 0) {
      console.log('ℹ️  No users found in the database yet.');
      console.log('   Users will appear here after they sign up/sign in.');
    } else {
      // Get all users with key information
      const users = await usersCollection.find({}, {
        projection: {
          firstName: 1,
          lastName: 1,
          email: 1,
          role: 1,
          status: 1,
          lastLoginAt: 1,
          createdAt: 1,
          emailVerified: 1
        }
      }).toArray();
      
      console.log('👥 Users in Database:');
      console.log('=====================');
      
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. ${user.firstName} ${user.lastName}`);
        console.log(`   📧 Email: ${user.email}`);
        console.log(`   👤 Role: ${user.role || 'Not set'}`);
        console.log(`   📊 Status: ${user.status || 'Not set'}`);
        console.log(`   ✅ Email Verified: ${user.emailVerified ? 'Yes' : 'No'}`);
        console.log(`   🕒 Created: ${user.createdAt ? new Date(user.createdAt).toLocaleString() : 'Unknown'}`);
        console.log(`   🔐 Last Login: ${user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'Never'}`);
      });
      
      // Show sign-in statistics
      const activeUsers = users.filter(u => u.status === 'active').length;
      const verifiedUsers = users.filter(u => u.emailVerified).length;
      const usersWithLogin = users.filter(u => u.lastLoginAt).length;
      
      console.log('\n📈 User Statistics:');
      console.log('==================');
      console.log(`   Active Users: ${activeUsers}/${totalUsers}`);
      console.log(`   Verified Users: ${verifiedUsers}/${totalUsers}`);
      console.log(`   Users with Login History: ${usersWithLogin}/${totalUsers}`);
    }
    
    await client.close();
    console.log('\n🔌 Connection closed');
    
  } catch (error) {
    console.log('❌ Error connecting to MongoDB:');
    console.log('Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check your internet connection');
    console.log('2. Verify MongoDB Atlas credentials');
    console.log('3. Check if the cluster is accessible');
    console.log('4. Try updating the connection string');
  }
}

// Run the check
checkUsers();

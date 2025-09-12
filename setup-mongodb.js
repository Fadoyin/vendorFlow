#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 MongoDB Setup for Vendor Management Platform');
console.log('==============================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  
  if (fs.existsSync(envExamplePath)) {
    const envContent = fs.readFileSync(envExamplePath, 'utf8');
    
    // Update MongoDB configuration
    const updatedContent = envContent
      .replace('MONGODB_URI=mongodb://localhost:27017/vendor-management', 'MONGODB_URI=mongodb://localhost:27017/vendor-management')
      .replace('MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/vendor-management', '# MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/vendor-management');
    
    fs.writeFileSync(envPath, updatedContent);
    console.log('✅ .env file created successfully!');
  } else {
    console.log('❌ env.example file not found. Creating basic .env file...');
    
    const basicEnv = `# MongoDB Configuration
# Choose one of the following options:

# Option 1: Local MongoDB (install MongoDB locally)
MONGODB_URI=mongodb://localhost:27017/vendor-management

# Option 2: MongoDB Atlas (cloud - recommended for production)
# MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/vendor-management

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production
JWT_EXPIRES_IN=24h

# Application Configuration
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# Development Configuration
DEBUG=true
LOG_LEVEL=debug
ENABLE_SWAGGER=true
ENABLE_CORS=true
`;
    
    fs.writeFileSync(envPath, basicEnv);
    console.log('✅ Basic .env file created successfully!');
  }
} else {
  console.log('✅ .env file already exists!');
}

console.log('\n📋 Next Steps:');
console.log('==============');
console.log('');
console.log('Option 1: Local MongoDB (Free)');
console.log('1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community');
console.log('2. Install MongoDB on your Windows machine');
console.log('3. Start MongoDB service');
console.log('4. Your .env file is already configured for local MongoDB');
console.log('');
console.log('Option 2: MongoDB Atlas (Cloud - Recommended)');
console.log('1. Go to: https://cloud.mongodb.com');
console.log('2. Sign up for free account');
console.log('3. Create a free cluster');
console.log('4. Get your connection string');
console.log('5. Update MONGODB_URI in .env file with your Atlas connection string');
console.log('');
console.log('🔧 To test the connection:');
console.log('1. Start your backend: cd apps/backend && npm run start:dev');
console.log('2. Check the console for MongoDB connection status');
console.log('');
console.log('💡 Tip: MongoDB Atlas is easier to set up and requires no local installation!');
console.log('');
console.log('🎯 Ready to connect MongoDB! Choose your option above.');

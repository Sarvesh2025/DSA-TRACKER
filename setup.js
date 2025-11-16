#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 DSA Tracker Setup Script\n');

// Check if .env.local exists
const envPath = path.join(__dirname, '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env.local file...');
  const envContent = `# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/dsa-tracker

# JWT Secret (Change this to a secure random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Next Auth
NEXTAUTH_SECRET=your-nextauth-secret-change-this
NEXTAUTH_URL=http://localhost:3000
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env.local file created\n');
} else {
  console.log('✅ .env.local file already exists\n');
}

// Check if node_modules exists
if (!fs.existsSync(path.join(__dirname, 'node_modules'))) {
  console.log('📦 Installing dependencies...');
  console.log('This may take a few minutes...\n');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('\n✅ Dependencies installed\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies');
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed\n');
}

// Check if problems-data.json exists
const problemsDataPath = path.join(__dirname, 'problems-data.json');
if (!fs.existsSync(problemsDataPath)) {
  console.log('⚠️  Warning: problems-data.json not found');
  console.log('Please make sure to copy problems-data.json to this directory before seeding.\n');
}

console.log('🎉 Setup complete!\n');
console.log('Next steps:');
console.log('1. Make sure MongoDB is running');
console.log('2. Run: npm run seed    (to import problems)');
console.log('3. Run: npm run dev     (to start the app)');
console.log('\nThen open http://localhost:3000 in your browser\n');


# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

### Step 1: Create Free Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Choose the FREE tier (M0)

### Step 2: Create Cluster
1. Choose a cloud provider (AWS recommended)
2. Select a region close to you
3. Click "Create Cluster" (takes 3-5 minutes)

### Step 3: Create Database User
1. Click "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create username and password (save these!)
5. Set privileges to "Read and write to any database"
6. Click "Add User"

### Step 4: Allow Network Access
1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (or add your IP)
4. Click "Confirm"

### Step 5: Get Connection String
1. Click "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/)
5. Replace `<password>` with your actual password
6. Add `/dsa-tracker` after `.net/` to specify database name

Example: `mongodb+srv://myuser:mypassword@cluster0.abc123.mongodb.net/dsa-tracker?retryWrites=true&w=majority`

### Step 6: Update .env.local
Replace the MONGODB_URI in your `.env.local` file with the Atlas connection string.

---

## Option 2: Local MongoDB Installation

### Windows Installation

1. **Download MongoDB Community Server**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, latest version, MSI
   - Download and run installer

2. **Install MongoDB**
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Keep default settings
   - Complete installation

3. **Verify Installation**
   Open PowerShell and run:
   ```powershell
   mongod --version
   ```

4. **Start MongoDB Service**
   ```powershell
   # Start service
   net start MongoDB
   
   # Check if running
   Get-Service MongoDB
   ```

5. **Alternative: Start MongoDB Manually**
   If service doesn't work:
   ```powershell
   # Create data directory
   mkdir C:\data\db
   
   # Start MongoDB
   mongod --dbpath C:\data\db
   ```

### macOS Installation

Using Homebrew:
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify it's running
brew services list
```

### Linux (Ubuntu/Debian) Installation

```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable auto-start on boot
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

---

## Troubleshooting

### MongoDB Won't Start (Windows)

Try these commands in PowerShell as Administrator:

```powershell
# Check if service exists
Get-Service MongoDB

# If service exists but stopped
Start-Service MongoDB

# If service doesn't exist, install it
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --config "C:\Program Files\MongoDB\Server\7.0\bin\mongod.cfg" --install

# Then start it
net start MongoDB
```

### Connection Still Refused

1. Check if MongoDB is running:
   ```powershell
   # Windows
   Get-Process mongod
   
   # Mac/Linux
   ps aux | grep mongod
   ```

2. Check port 27017 is available:
   ```powershell
   # Windows
   netstat -an | findstr 27017
   
   # Mac/Linux
   netstat -an | grep 27017
   ```

3. Try connecting with MongoDB Compass (GUI tool):
   - Download from: https://www.mongodb.com/try/download/compass
   - Connect to: mongodb://localhost:27017

---

## Quick Verification

After setup, test your connection:

```javascript
// Create test.js
const mongoose = require('mongoose');
mongoose.connect('YOUR_MONGODB_URI')
  .then(() => console.log('✅ Connected!'))
  .catch(err => console.error('❌ Error:', err))
  .finally(() => process.exit());
```

Run: `node test.js`


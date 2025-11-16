# DSA Tracker - Setup Guide

Follow these steps to get your DSA Tracker application up and running.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB**
   - **Option A - Local Installation**:
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
     - Default connection: `mongodb://localhost:27017`
   
   - **Option B - MongoDB Atlas (Cloud)**:
     - Create free account: https://www.mongodb.com/cloud/atlas/register
     - Create a cluster
     - Get your connection string

## Step-by-Step Setup

### 1. Install Dependencies

Open terminal in the `dsa-tracker` directory and run:

```bash
npm install
```

This will install all required packages including Next.js, React, MongoDB, and authentication libraries.

### 2. Configure Environment Variables

Create a `.env.local` file in the root of the `dsa-tracker` directory:

```bash
# For Windows PowerShell
New-Item .env.local

# For Windows Command Prompt or Git Bash
echo. > .env.local
```

Then open `.env.local` and add the following content:

```env
# MongoDB Connection
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/dsa-tracker

# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/dsa-tracker?retryWrites=true&w=majority

# JWT Secret (IMPORTANT: Change this to a random string in production!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345678

# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-change-this-12345678
NEXTAUTH_URL=http://localhost:3000
```

**Security Note**: The JWT_SECRET and NEXTAUTH_SECRET should be random, secure strings in production. You can generate them using:

```bash
# Option 1 - Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Option 2 - Online generator
# Visit: https://generate-secret.vercel.app/32
```

### 3. Start MongoDB

#### For Local MongoDB:

**Windows:**
- MongoDB should start automatically as a service after installation
- Or manually start: Search for "Services" → Find "MongoDB" → Start

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

#### For MongoDB Atlas:
- Your cloud database is always running, no need to start it
- Just ensure your connection string is correct in `.env.local`

### 4. Seed the Database

Import all 2000+ DSA problems into your database:

```bash
npm run seed
```

You should see output like:
```
✅ Connected to MongoDB
✅ Imported 2028/2028 problems
🎉 Successfully seeded all problems!
```

### 5. Start the Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:3000**

### 6. Create Your Account

1. Open http://localhost:3000 in your browser
2. Click "Sign Up" or "Get Started"
3. Fill in your details:
   - Full Name
   - Email
   - Password (minimum 6 characters)
4. Click "Sign Up"
5. You'll be automatically logged in and redirected to the dashboard

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongooseServerSelectionError: connect ECONNREFUSED"**

- **Solution**: Make sure MongoDB is running
- Check if MongoDB service is active
- Verify MONGODB_URI in `.env.local` is correct

### Port Already in Use

**Error: "Port 3000 is already in use"**

- **Solution**: Either stop the other application using port 3000, or run Next.js on a different port:
  ```bash
  npx next dev -p 3001
  ```

### Module Not Found Errors

**Error: "Cannot find module..."**

- **Solution**: Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

### Database Seeding Issues

**Error: "Cannot read problems-data.json"**

- **Solution**: Make sure you're running `npm run seed` from the `dsa-tracker` directory
- Verify that `problems-data.json` exists in the root directory

## Verification Checklist

Before using the application, verify:

- [ ] MongoDB is running (local) or connection string is correct (Atlas)
- [ ] `.env.local` file exists with all required variables
- [ ] Dependencies installed successfully (`node_modules` folder exists)
- [ ] Database seeded successfully (2028 problems)
- [ ] Development server is running
- [ ] Can access http://localhost:3000
- [ ] Can register a new account
- [ ] Can see problems on the dashboard

## Next Steps

Once everything is running:

1. **Explore the Dashboard**: View all problems and statistics
2. **Try Filters**: Filter by category or search for specific problems
3. **Track Progress**: Click "Solved" to increment count, checkmark to mark as done
4. **Add Notes**: Click the pencil icon to add personal notes
5. **View Statistics**: Check your progress stats at the top

## Production Deployment

For deploying to production:

1. Update `.env` variables with production values
2. Use strong, random secrets for JWT_SECRET and NEXTAUTH_SECRET
3. Use MongoDB Atlas for the database
4. Deploy to Vercel, Railway, or your preferred platform
5. Add your production domain to NEXTAUTH_URL

## Need Help?

If you encounter any issues:

1. Check the error message in the terminal
2. Review this setup guide
3. Check MongoDB connection logs
4. Verify all environment variables are set correctly
5. Make sure all prerequisites are installed

## Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Seed database
npm run seed

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

Enjoy tracking your DSA journey! 🚀


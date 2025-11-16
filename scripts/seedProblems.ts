import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables from .env.local
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-tracker';

console.log('🔍 Using MongoDB URI:', MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@')); // Hide password in logs

// Define schemas directly in the script to avoid module issues
const problemSchema = new mongoose.Schema({
  title: String,
  url: String,
  mainCategory: String,
  subCategory: String,
  categoryPath: [String],
}, { timestamps: true });

const Problem = mongoose.models.Problem || mongoose.model('Problem', problemSchema);

async function seedProblems() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Read problems data
    const problemsPath = path.join(process.cwd(), 'problems-data.json');
    const problemsData = JSON.parse(fs.readFileSync(problemsPath, 'utf-8'));

    console.log(`📊 Found ${problemsData.length} problems to seed`);

    // Clear existing problems
    console.log('🗑️  Clearing existing problems...');
    await Problem.deleteMany({});

    // Insert problems in batches
    const batchSize = 100;
    let imported = 0;

    for (let i = 0; i < problemsData.length; i += batchSize) {
      const batch = problemsData.slice(i, i + batchSize);
      await Problem.insertMany(batch, { ordered: false });
      imported += batch.length;
      console.log(`✅ Imported ${imported}/${problemsData.length} problems`);
    }

    console.log('🎉 Successfully seeded all problems!');

    // Display some stats
    const categories = await Problem.distinct('subCategory');
    console.log(`\n📁 Total categories: ${categories.length}`);
    console.log(`📝 Total problems: ${await Problem.countDocuments()}`);

  } catch (error) {
    console.error('❌ Error seeding problems:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
  }
}

// Run the seed function
seedProblems();


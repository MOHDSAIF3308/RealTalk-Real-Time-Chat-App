import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    console.log('Attempting to connect to:', process.env.MONGO_DB_URI?.substring(0, 30) + '...');
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log('✅ MongoDB Connected Successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection Error:', error.message);
    process.exit(1);
  }
};

connectDB();
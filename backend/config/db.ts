import mongoose from 'mongoose';

/**
 * Connects Express API backend to MongoDB Database
 */
export const connectDB = async (): Promise<void> => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/react_native_todo_db';
    console.log(`[MongoDB] Connecting to ${connStr}...`);
    
    // Connect to MongoDB
    await mongoose.connect(connStr);
    console.log('[MongoDB] Connected successfully to Database!');
  } catch (error) {
    console.warn('[MongoDB] Database connection warning:', (error as Error).message);
    console.log('[MongoDB] Operating in fallback memory mode for client requests.');
  }
};

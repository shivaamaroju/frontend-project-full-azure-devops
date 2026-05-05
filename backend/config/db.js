import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB Connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    // Don't crash the app - just log the error
  }
};
import mongoose from "mongoose";
import pino from "pino";

const logger = pino();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        logger.info("MongoDB connected successfully");
    } catch (err) {
        logger.error(`MongoDB connection error: ${err.message}`);
        await new Promise(resolve => setTimeout(resolve, 5000));
        await connectDB();
    }
}

export default connectDB;
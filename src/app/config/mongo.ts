import mongoose from "mongoose";

const MONGODB_URI = process.env.DB_ADDR; 

const connectMongoDB = async () => {
    try {
        if (MONGODB_URI) {
            await mongoose.connect(MONGODB_URI, {
                dbName: "nextjs-backend", 
            });
            console.log("Connected to MongoDB.");
        } else {
            throw Error("No connection string!");
        }
    } catch (error) {
        console.log("MongoDB connection error:", error);
    }
};

export default connectMongoDB;

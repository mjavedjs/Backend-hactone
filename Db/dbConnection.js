import mongoose from "mongoose";

export const connectDb = () => {
    mongoose.connect(process.env.MONGODB_URI, {
        dbName: "aiHealth"
    }).then(() => {
        console.log("✅ Database connected successfully");
    }).catch((error) => {
        console.log("❌ Database connection failed:", error.message);
    });
};
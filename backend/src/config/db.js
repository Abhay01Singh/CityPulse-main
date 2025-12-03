import mongoose from "mongoose";

export default async function connectDB() {
  try {
    const conn = await mongoose.connect(`${process.env.MONGO_URI}/citypulse`);
    console.log("MongoDB connected✅:", conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection Error ❌:", error.message);
    process.exit(1);
  }
}

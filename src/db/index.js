import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const connectDB = async () => {
  try {
    const connect = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(`Connected to MongoDB: ${connect.connection.host}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
export default connectDB;

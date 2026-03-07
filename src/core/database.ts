import mongoose from "mongoose";
import { config } from "../config/config";

export class Database {
  static async connect(): Promise<void> {
    await mongoose.connect(config.mongoUrl as string);
    console.log("✅ MongoDB Connected");
  }
}
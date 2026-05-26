import { MongoClient } from "mongodb";
import "dotenv/config";

const mongoUri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

if (!mongoUri) {
  throw new Error("MONGO_URI is not defined in .env file");
}

if (!dbName) {
  throw new Error("DB_NAME is not defined in .env file");
}

const client = new MongoClient(mongoUri);

let database = null;

export async function connectToDatabase() {
  try {
    await client.connect();

    database = client.db(dbName);

    console.log(`Connected to MongoDB database: ${dbName}`);

    return database;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
}

export function getDatabase() {
  if (!database) {
    throw new Error("Database connection has not been established");
  }

  return database;
}

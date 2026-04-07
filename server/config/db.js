const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const connectDB = async () => {
  try {
    const configuredUri = process.env.MONGO_URI;
    const hasAtlasUri =
      configuredUri &&
      typeof configuredUri === "string" &&
      configuredUri.trim() &&
      !configuredUri.includes("your_mongodb_atlas_connection_string");

    if (hasAtlasUri) {
      const conn = await mongoose.connect(configuredUri);
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return;
    }

    // Developer-friendly fallback for local demo when Atlas URI is not configured.
    const memoryServer = await MongoMemoryServer.create();
    const memoryUri = memoryServer.getUri("alca");
    await mongoose.connect(memoryUri);
    console.log("MongoDB Atlas URI missing. Running with in-memory MongoDB for demo mode.");
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

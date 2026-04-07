const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

dotenv.config();

const seedUsers = async () => {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes("your_mongodb_atlas_connection_string")) {
      throw new Error("Set a valid MONGO_URI in server/.env before running seed.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const demoUsers = [
      {
        name: "ALCA Admin",
        email: "admin@alca.com",
        password: "Admin@12345",
        role: "admin"
      },
      {
        name: "ALCA Student",
        email: "student@alca.com",
        password: "Student@12345",
        role: "student"
      }
    ];

    for (const demoUser of demoUsers) {
      const existing = await User.findOne({ email: demoUser.email });
      if (existing) {
        console.log(`User already exists: ${demoUser.email}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(demoUser.password, 10);
      await User.create({
        name: demoUser.name,
        email: demoUser.email,
        password: hashedPassword,
        role: demoUser.role
      });

      console.log(`Created ${demoUser.role}: ${demoUser.email}`);
    }

    await mongoose.disconnect();
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

seedUsers();

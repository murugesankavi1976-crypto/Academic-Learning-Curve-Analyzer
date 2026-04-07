const dotenv = require("dotenv");
const mongoose = require("mongoose");
const User = require("../models/User");
const Record = require("../models/Record");

dotenv.config();

const demoDatasets = {
  "admin@alca.com": [
    { subject: "Mathematics", marks: 72, semester: 1, attendance: 88 },
    { subject: "Physics", marks: 68, semester: 1, attendance: 84 },
    { subject: "Chemistry", marks: 70, semester: 1, attendance: 86 },
    { subject: "Mathematics", marks: 78, semester: 2, attendance: 90 },
    { subject: "Physics", marks: 74, semester: 2, attendance: 87 },
    { subject: "Chemistry", marks: 76, semester: 2, attendance: 89 },
    { subject: "Mathematics", marks: 83, semester: 3, attendance: 92 },
    { subject: "Physics", marks: 79, semester: 3, attendance: 90 },
    { subject: "Chemistry", marks: 81, semester: 3, attendance: 91 },
    { subject: "Data Structures", marks: 86, semester: 4, attendance: 94 },
    { subject: "Algorithms", marks: 82, semester: 4, attendance: 92 },
    { subject: "Database Systems", marks: 88, semester: 4, attendance: 95 }
  ],
  "student@alca.com": [
    { subject: "Mathematics", marks: 61, semester: 1, attendance: 80 },
    { subject: "Physics", marks: 54, semester: 1, attendance: 76 },
    { subject: "English", marks: 73, semester: 1, attendance: 91 },
    { subject: "Mathematics", marks: 66, semester: 2, attendance: 83 },
    { subject: "Physics", marks: 58, semester: 2, attendance: 79 },
    { subject: "English", marks: 75, semester: 2, attendance: 92 },
    { subject: "Programming in C", marks: 69, semester: 3, attendance: 86 },
    { subject: "Data Structures", marks: 64, semester: 3, attendance: 84 },
    { subject: "Digital Logic", marks: 59, semester: 3, attendance: 81 },
    { subject: "Database Systems", marks: 71, semester: 4, attendance: 88 },
    { subject: "Computer Networks", marks: 67, semester: 4, attendance: 85 },
    { subject: "Operating Systems", marks: 62, semester: 4, attendance: 82 }
  ]
};

async function seedRecords() {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI.includes("your_mongodb_atlas_connection_string")) {
      throw new Error("Set a valid MONGO_URI in server/.env before running seed.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    for (const [email, records] of Object.entries(demoDatasets)) {
      const user = await User.findOne({ email });

      if (!user) {
        console.log(`Skipping ${email}: user not found`);
        continue;
      }

      const existingCount = await Record.countDocuments({ userId: user._id });
      if (existingCount > 0) {
        console.log(`Skipping ${email}: records already exist`);
        continue;
      }

      const docs = records.map((record, index) => ({
        ...record,
        userId: user._id,
        createdAt: new Date(2025, index, 10 + (index % 10)),
        updatedAt: new Date(2025, index, 10 + (index % 10))
      }));

      await Record.insertMany(docs);
      console.log(`Inserted ${docs.length} records for ${email}`);
    }

    await mongoose.disconnect();
    console.log("Sample record seeding complete");
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
}

seedRecords();

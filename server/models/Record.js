const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, required: true, trim: true },
    marks: { type: Number, required: true, min: 0, max: 100 },
    semester: { type: Number, required: true, min: 1, max: 12 },
    attendance: { type: Number, required: true, min: 0, max: 100 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Record", recordSchema);

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    branch: { type: String, default: "CSE" },
    year: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);

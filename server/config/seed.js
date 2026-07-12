require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./db");
const Faculty = require("../models/Faculty");
const Student = require("../models/Student");

const students = [
  { name: "Aarav Sharma", rollNo: "22CS001", branch: "CSE", year: 3 },
  { name: "Priya Reddy", rollNo: "22CS002", branch: "CSE", year: 3 },
  { name: "Rohan Gupta", rollNo: "22CS003", branch: "CSE", year: 3 },
  { name: "Sneha Iyer", rollNo: "22CS004", branch: "CSE", year: 3 },
  { name: "Karthik Rao", rollNo: "22CS005", branch: "CSE", year: 3 },
  { name: "Ananya Singh", rollNo: "22CS006", branch: "CSE", year: 3 },
  { name: "Vikram Nair", rollNo: "22CS007", branch: "CSE", year: 3 },
  { name: "Divya Menon", rollNo: "22CS008", branch: "CSE", year: 3 },
  { name: "Arjun Patel", rollNo: "22CS009", branch: "CSE", year: 3 },
  { name: "Meera Joshi", rollNo: "22CS010", branch: "CSE", year: 3 },
];

const seed = async () => {
  await connectDB();

  await Faculty.deleteMany({});
  await Student.deleteMany({});

  const hashedPassword = await bcrypt.hash("faculty123", 10);
  await Faculty.create({
    name: "John Faculty",
    email: "faculty@college.edu",
    password: hashedPassword,
  });

  await Student.insertMany(students);

  console.log("Seed complete.");
  console.log("Faculty login -> email: faculty@college.edu | password: faculty123");
  mongoose.connection.close();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

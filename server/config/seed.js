require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./db");
const { resetWithSeed, saveData } = require("./store");

const seed = async () => {
  await connectDB();

  const hashedPassword = await bcrypt.hash("faculty123", 10);
  await resetWithSeed(hashedPassword);

  console.log("Seed complete.");
  console.log("Faculty login -> email: faculty@college.edu | password: faculty123");
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

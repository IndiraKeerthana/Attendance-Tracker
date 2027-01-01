require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./db");
const { resetWithSeed } = require("./store");

async function seed() {
  const password = process.env.DEMO_FACULTY_PASSWORD;
  if (!password || password.length < 12) {
    throw new Error("Set DEMO_FACULTY_PASSWORD to a private password of at least 12 characters.");
  }
  await connectDB();
  const hashedPassword = await bcrypt.hash(password, 10);
  await resetWithSeed(hashedPassword);
  console.log("Local demo seed complete. Use the configured faculty password.");
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

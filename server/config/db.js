const { loadData } = require("./store");

const connectDB = async () => {
  try {
    loadData();
    console.log("Local data store ready.");
  } catch (err) {
    console.error("Data store error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

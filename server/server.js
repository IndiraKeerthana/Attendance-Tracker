require("dotenv").config();
const { getJwtSecret } = require("./config/security");
getJwtSecret(); // Fail before starting an insecure server.
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const studentPortalRoutes = require("./routes/studentPortalRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => res.json({ status: "Attendance System API running" }));

app.use("/", authRoutes);
app.use("/students", studentRoutes);
app.use("/student", studentPortalRoutes);
app.use("/subjects", subjectRoutes);
app.use("/attendance", attendanceRoutes);

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "127.0.0.1";
app.listen(PORT, HOST, () => console.log(`Server running on ${HOST}:${PORT}`));

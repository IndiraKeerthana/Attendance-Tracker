const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const {
  markAttendance,
  getAttendance,
  getStudentAttendance,
} = require("../controllers/attendanceController");

router.post("/", protect, markAttendance);
router.get("/", protect, getAttendance);
router.get("/:studentId", protect, getStudentAttendance);

module.exports = router;

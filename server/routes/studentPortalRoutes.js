const express = require("express");
const router = express.Router();
const protectStudent = require("../middleware/studentAuth");
const {
  getStudentPortal,
  getStudentHistory,
  getStudentTimetable,
} = require("../controllers/studentPortalController");

router.get("/me", protectStudent, getStudentPortal);
router.get("/history", protectStudent, getStudentHistory);
router.get("/timetable", protectStudent, getStudentTimetable);

module.exports = router;
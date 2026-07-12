const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const { getSubjects, getTimetable } = require("../controllers/subjectController");

router.get("/", protect, getSubjects);
router.get("/timetable", protect, getTimetable);

module.exports = router;
const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth");
const { getStudents, getStudentById } = require("../controllers/studentController");

router.get("/", protect, getStudents);
router.get("/:id", protect, getStudentById);

module.exports = router;

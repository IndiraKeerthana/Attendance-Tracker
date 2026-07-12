const express = require("express");
const router = express.Router();
const { login, loginStudent } = require("../controllers/authController");

router.post("/faculty/login", login);
router.post("/student/login", loginStudent);

module.exports = router;

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findFacultyByEmail, findStudentByRollNo } = require("../config/store");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const faculty = await findFacultyByEmail(email);
    if (!faculty) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, faculty.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: faculty._id, email: faculty.email, name: faculty.name, role: "faculty" },
      process.env.JWT_SECRET || "change_this_secret_key",
      { expiresIn: "8h" }
    );

    res.json({
      token,
      faculty: { id: faculty._id, name: faculty.name, email: faculty.email, role: "faculty" },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.loginStudent = async (req, res) => {
  try {
    const { rollNo, password } = req.body;
    if (!rollNo || !password) {
      return res.status(400).json({ message: "Roll number and password are required" });
    }

    const student = await findStudentByRollNo(rollNo);
    if (!student || student.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: student._id, rollNo: student.rollNo, name: student.name, branch: student.branch, role: "student" },
      process.env.JWT_SECRET || "change_this_secret_key",
      { expiresIn: "8h" }
    );

    res.json({
      token,
      student: {
        id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        branch: student.branch,
        year: student.year,
        role: "student",
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

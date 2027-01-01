const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("../config/security");
const { findFacultyByEmail, findStudentByRollNo } = require("../config/store");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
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
      getJwtSecret(),
      { expiresIn: "8h", algorithm: "HS256" }
    );

    res.json({
      token,
      faculty: { id: faculty._id, name: faculty.name, email: faculty.email, role: "faculty" },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.loginStudent = async (req, res) => {
  try {
    const { rollNo, password } = req.body;
    if (typeof rollNo !== "string" || !rollNo.trim() || typeof password !== "string" || !password) {
      return res.status(400).json({ message: "Roll number and password are required" });
    }

    const student = await findStudentByRollNo(rollNo);
    if (!student || student.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: student._id, rollNo: student.rollNo, name: student.name, branch: student.branch, role: "student" },
      getJwtSecret(),
      { expiresIn: "8h", algorithm: "HS256" }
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
    res.status(500).json({ message: "Server error" });
  }
};

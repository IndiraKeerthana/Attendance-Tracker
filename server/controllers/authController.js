const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findFacultyByEmail } = require("../config/store");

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
      { id: faculty._id, email: faculty.email, name: faculty.name },
      process.env.JWT_SECRET || "change_this_secret_key",
      { expiresIn: "8h" }
    );

    res.json({
      token,
      faculty: { id: faculty._id, name: faculty.name, email: faculty.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

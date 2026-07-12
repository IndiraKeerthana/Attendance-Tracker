const Attendance = require("../models/Attendance");

// POST /attendance  — mark or update attendance for a student on a date
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;
    if (!studentId || !date || !status) {
      return res.status(400).json({ message: "studentId, date and status are required" });
    }
    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({ message: "status must be Present or Absent" });
    }

    const record = await Attendance.findOneAndUpdate(
      { studentId, date },
      { studentId, date, status },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).populate("studentId", "name rollNo branch year");

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /attendance?date=YYYY-MM-DD  — report for a given date (defaults to today)
exports.getAttendance = async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const records = await Attendance.find({ date })
      .populate("studentId", "name rollNo branch year")
      .sort({ "studentId.rollNo": 1 });
    res.json({ date, records });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /attendance/:studentId — full history for one student
exports.getStudentAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({ studentId: req.params.studentId }).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

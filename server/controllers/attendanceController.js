const { publicAttendance } = require("./publicRecords");
const {
  upsertAttendance,
  getStudentById,
  listAttendanceByDate,
  listAttendanceByStudentId,
  getSubjectById,
  listTimetable,
} = require("../config/store");

// POST /attendance  — mark or update attendance for a student on a date
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;
    if (![studentId, subjectId, date, status].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "studentId, subjectId, date and status are required" });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
      return res.status(400).json({ message: "date must be a valid YYYY-MM-DD date" });
    }
    if (![ "Present", "Absent" ].includes(status)) {
      return res.status(400).json({ message: "status must be Present or Absent" });
    }

    const student = await getStudentById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });
    const subject = await getSubjectById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    const record = await upsertAttendance({ studentId, subjectId, date, status });

    res.json(publicAttendance(record));
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /attendance?date=YYYY-MM-DD  — report for a given date (defaults to today)
exports.getAttendance = async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().slice(0, 10);
    const subjectId = req.query.subjectId || "";
    const records = await listAttendanceByDate(date, subjectId);
    const timetable = req.query.day ? await listTimetable(req.query.day) : [];
    res.json({ date, subjectId, records: records.map(publicAttendance), timetable });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /attendance/:studentId — full history for one student
exports.getStudentAttendance = async (req, res) => {
  try {
    const records = await listAttendanceByStudentId(req.params.studentId);
    res.json(records.map(publicAttendance));
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

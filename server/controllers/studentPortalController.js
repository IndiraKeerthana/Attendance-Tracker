const { publicAttendance } = require("./publicRecords");
const { findStudentById, getStudentAttendanceSummary, listTimetable } = require("../config/store");

exports.getStudentPortal = async (req, res) => {
  try {
    const student = await findStudentById(req.student.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const summary = await getStudentAttendanceSummary(student._id);
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const timetable = await listTimetable(today);

    res.json({
      student: {
        id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        branch: student.branch,
        year: student.year,
      },
      summary,
      records: summary.subjectSummary ? undefined : [],
      timetable,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getStudentHistory = async (req, res) => {
  try {
    const student = await findStudentById(req.student.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const summary = await getStudentAttendanceSummary(student._id);
    res.json({
      student: {
        id: student._id,
        name: student.name,
        rollNo: student.rollNo,
        branch: student.branch,
        year: student.year,
      },
      summary,
      records: (await require("../config/store").listAttendanceByStudentId(student._id)).map(publicAttendance),
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getStudentTimetable = async (req, res) => {
  try {
    const day = req.query.day || new Date().toLocaleDateString("en-US", { weekday: "long" });
    const timetable = await listTimetable(day);
    res.json({ day, timetable });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

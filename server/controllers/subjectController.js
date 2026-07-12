const { listSubjects, listTimetable } = require("../config/store");

exports.getSubjects = async (req, res) => {
  try {
    const subjects = await listSubjects();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getTimetable = async (req, res) => {
  try {
    const { day } = req.query;
    const timetable = await listTimetable(day || "");
    res.json({ day: day || "", timetable });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
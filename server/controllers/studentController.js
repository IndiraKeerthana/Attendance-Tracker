const { publicStudent } = require("./publicRecords");
const { listStudents, getStudentById } = require("../config/store");

exports.getStudents = async (req, res) => {
  try {
    const { search } = req.query;
    const students = await listStudents(search || "");
    res.json(students.map(publicStudent));
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await getStudentById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(publicStudent(student));
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Explicitly allow only fields needed by the UI. Do not pass storage objects through.
function publicStudent(student) {
  if (!student || typeof student !== "object") return student;
  const { _id, name, rollNo, branch, year } = student;
  return { _id, name, rollNo, branch, year };
}

function publicAttendance(record) {
  if (!record || typeof record !== "object") return record;
  const { _id, studentId, subjectId, date, status } = record;
  return { _id, studentId: publicStudent(studentId), subjectId, date, status };
}

module.exports = { publicStudent, publicAttendance };

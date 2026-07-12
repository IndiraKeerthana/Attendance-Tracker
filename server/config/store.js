const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dataFile = path.join(__dirname, "store.json");
const emptyData = {
  faculty: [],
  students: [],
  subjects: [],
  timetable: [],
  attendance: [],
};

let cache = null;

const ensureDataShape = (data) => ({
  faculty: Array.isArray(data?.faculty) ? data.faculty : [],
  students: Array.isArray(data?.students) ? data.students : [],
  subjects: Array.isArray(data?.subjects) ? data.subjects : [],
  timetable: Array.isArray(data?.timetable) ? data.timetable : [],
  attendance: Array.isArray(data?.attendance) ? data.attendance : [],
});

const loadData = () => {
  if (cache) {
    return cache;
  }

  if (!fs.existsSync(dataFile)) {
    cache = { ...emptyData };
    return cache;
  }

  try {
    const raw = fs.readFileSync(dataFile, "utf8");
    cache = ensureDataShape(JSON.parse(raw));
  } catch {
    cache = { ...emptyData };
  }

  return cache;
};

const saveData = (data) => {
  cache = ensureDataShape(data);
  fs.writeFileSync(dataFile, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
  return cache;
};

const createId = () => crypto.randomUUID();

const seedData = (facultyPasswordHash) => ({
  faculty: [
    {
      _id: createId(),
      name: "John Faculty",
      email: "faculty@college.edu",
      password: facultyPasswordHash,
    },
  ],
  students: [
    { _id: createId(), name: "Aarav Sharma", rollNo: "22CS001", password: "22CS001@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Priya Reddy", rollNo: "22CS002", password: "22CS002@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Rohan Gupta", rollNo: "22CS003", password: "22CS003@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Sneha Iyer", rollNo: "22CS004", password: "22CS004@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Karthik Rao", rollNo: "22CS005", password: "22CS005@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Ananya Singh", rollNo: "22CS006", password: "22CS006@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Vikram Nair", rollNo: "22CS007", password: "22CS007@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Divya Menon", rollNo: "22CS008", password: "22CS008@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Arjun Patel", rollNo: "22CS009", password: "22CS009@student", branch: "CSE", year: 3 },
    { _id: createId(), name: "Meera Joshi", rollNo: "22CS010", password: "22CS010@student", branch: "CSE", year: 3 },
  ],
  subjects: [
    { _id: createId(), code: "CS301", name: "Data Structures", branch: "CSE", semester: 3, faculty: "John Faculty" },
    { _id: createId(), code: "CS302", name: "Object Oriented Programming", branch: "CSE", semester: 3, faculty: "John Faculty" },
    { _id: createId(), code: "CS303", name: "Database Management Systems", branch: "CSE", semester: 3, faculty: "John Faculty" },
    { _id: createId(), code: "CS304", name: "Computer Networks", branch: "CSE", semester: 3, faculty: "John Faculty" },
    { _id: createId(), code: "CS305", name: "Operating Systems", branch: "CSE", semester: 3, faculty: "John Faculty" },
  ],
  timetable: [
    { _id: createId(), day: "Monday", period: "09:00-10:00", subjectCode: "CS301", room: "Lab 1" },
    { _id: createId(), day: "Monday", period: "10:00-11:00", subjectCode: "CS302", room: "Classroom 2" },
    { _id: createId(), day: "Tuesday", period: "09:00-10:00", subjectCode: "CS303", room: "Lab 2" },
    { _id: createId(), day: "Tuesday", period: "10:00-11:00", subjectCode: "CS304", room: "Classroom 2" },
    { _id: createId(), day: "Wednesday", period: "09:00-10:00", subjectCode: "CS305", room: "Classroom 1" },
    { _id: createId(), day: "Wednesday", period: "10:00-11:00", subjectCode: "CS301", room: "Lab 1" },
    { _id: createId(), day: "Thursday", period: "09:00-10:00", subjectCode: "CS302", room: "Classroom 2" },
    { _id: createId(), day: "Thursday", period: "10:00-11:00", subjectCode: "CS303", room: "Lab 2" },
    { _id: createId(), day: "Friday", period: "09:00-10:00", subjectCode: "CS304", room: "Classroom 1" },
    { _id: createId(), day: "Friday", period: "10:00-11:00", subjectCode: "CS305", room: "Lab 1" },
  ],
  attendance: [],
});

const resetWithSeed = (facultyPasswordHash) => saveData(seedData(facultyPasswordHash));

const findFacultyByEmail = async (email) => loadData().faculty.find((faculty) => faculty.email === email) || null;

const findStudentByRollNo = async (rollNo) =>
  loadData().students.find((student) => student.rollNo === rollNo) || null;

const findStudentById = async (studentId) => loadData().students.find((student) => student._id === studentId) || null;

const listSubjects = async () => loadData().subjects;

const getSubjectById = async (subjectId) => loadData().subjects.find((subject) => subject._id === subjectId) || null;

const getSubjectByCode = async (subjectCode) => loadData().subjects.find((subject) => subject.code === subjectCode) || null;

const listTimetable = async (day) => {
  const timetable = loadData().timetable;
  const subjectList = loadData().subjects;
  const matchingEntries = day
    ? timetable.filter((entry) => entry.day.toLowerCase() === day.toLowerCase())
    : timetable;

  return matchingEntries.map((entry) => ({
    ...entry,
    subject: subjectList.find((subject) => subject.code === entry.subjectCode) || null,
  }));
};

const listStudents = async (search = "") => {
  const query = search.trim().toLowerCase();
  const students = loadData().students.filter((student) => {
    if (!query) {
      return true;
    }

    return (
      student.name.toLowerCase().includes(query) ||
      student.rollNo.toLowerCase().includes(query)
    );
  });

  return [...students].sort((a, b) => a.rollNo.localeCompare(b.rollNo));
};

const getStudentById = findStudentById;

const populateAttendanceRecord = async (record) => {
  const student = await getStudentById(record.studentId);
  const subject = await getSubjectById(record.subjectId);
  return {
    ...record,
    studentId: student || record.studentId,
    subjectId: subject || record.subjectId,
  };
};

const listAttendanceByDate = async (date, subjectId = "") => {
  const records = loadData().attendance.filter((record) => {
    const matchesDate = record.date === date;
    const matchesSubject = subjectId ? record.subjectId === subjectId : true;
    return matchesDate && matchesSubject;
  });
  const populated = await Promise.all(records.map(populateAttendanceRecord));

  return populated.sort((a, b) => {
    const rollA = a.studentId?.rollNo || "";
    const rollB = b.studentId?.rollNo || "";
    return rollA.localeCompare(rollB);
  });
};

const listAttendanceByStudentId = async (studentId) =>
  Promise.all(
    loadData()
      .attendance
      .filter((record) => record.studentId === studentId)
      .sort((a, b) => b.date.localeCompare(a.date))
      .map(populateAttendanceRecord)
  );

const getStudentAttendanceSummary = async (studentId) => {
  const records = await listAttendanceByStudentId(studentId);
  const presentClasses = records.filter((record) => record.status === "Present").length;
  const absentClasses = records.filter((record) => record.status === "Absent").length;
  const totalClasses = records.length;
  const percentage = totalClasses ? Number(((presentClasses / totalClasses) * 100).toFixed(1)) : 0;

  const subjectSummaryMap = new Map();
  records.forEach((record) => {
    const subject = record.subjectId;
    const key = subject?._id || record.subjectId;
    if (!subjectSummaryMap.has(key)) {
      subjectSummaryMap.set(key, {
        subjectId: key,
        code: subject?.code || "-",
        name: subject?.name || "Unknown Subject",
        total: 0,
        present: 0,
        absent: 0,
      });
    }

    const summary = subjectSummaryMap.get(key);
    summary.total += 1;
    if (record.status === "Present") {
      summary.present += 1;
    } else {
      summary.absent += 1;
    }
  });

  const subjectSummary = [...subjectSummaryMap.values()].map((item) => ({
    ...item,
    percentage: item.total ? Number(((item.present / item.total) * 100).toFixed(1)) : 0,
  }));

  return {
    totalClasses,
    presentClasses,
    absentClasses,
    percentage,
    subjectSummary,
  };
};

const upsertAttendance = async ({ studentId, subjectId, date, status }) => {
  const data = loadData();
  const index = data.attendance.findIndex(
    (record) => record.studentId === studentId && record.subjectId === subjectId && record.date === date
  );
  const record = {
    _id: index >= 0 ? data.attendance[index]._id : createId(),
    studentId,
    subjectId,
    date,
    status,
  };

  if (index >= 0) {
    data.attendance[index] = record;
  } else {
    data.attendance.push(record);
  }

  saveData(data);
  return populateAttendanceRecord(record);
};

module.exports = {
  loadData,
  saveData,
  resetWithSeed,
  findFacultyByEmail,
  findStudentByRollNo,
  findStudentById,
  listSubjects,
  getSubjectById,
  getSubjectByCode,
  listTimetable,
  listStudents,
  getStudentById,
  listAttendanceByDate,
  listAttendanceByStudentId,
  upsertAttendance,
  getStudentAttendanceSummary,
};
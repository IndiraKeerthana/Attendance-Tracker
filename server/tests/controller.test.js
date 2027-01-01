const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const publicRecords = require("../controllers/publicRecords");

function loadController(file, store) {
  const module = { exports: {} };
  const source = fs.readFileSync(path.join(__dirname, "../controllers", file), "utf8");
  vm.runInNewContext(source, {
    exports: module.exports, module,
    require(name) {
      if (name === "../config/store") return store;
      if (name === "./publicRecords") return publicRecords;
      throw new Error("Unexpected module: " + name);
    }
  }, { filename: file });
  return module.exports;
}

function response() {
  return { code: 200, body: undefined, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
}

const student = { _id: "student-id", name: "Synthetic Student", rollNo: "DEMO-01", branch: "CSE", year: 3, password: crypto.randomBytes(16).toString("hex") };
const subject = { _id: "subject-id", code: "DEMO" };
const record = { _id: "record-id", studentId: student, subjectId: subject, date: "2026-01-01", status: "Present" };
const store = {
  listStudents: async () => [student],
  getStudentById: async id => id === student._id ? student : null,
  findStudentById: async id => id === student._id ? student : null,
  getSubjectById: async () => subject,
  upsertAttendance: async () => record,
  listAttendanceByDate: async () => [record],
  listAttendanceByStudentId: async () => [record],
  getStudentAttendanceSummary: async () => ({ subjectSummary: [] }),
  listTimetable: async () => []
};
const doesNotExpose = res => assert.equal(JSON.stringify(res.body).includes(student.password), false);

test("student directory and details redact credentials", async () => {
  const ctrl = loadController("studentController.js", store);
  let res = response();
  await ctrl.getStudents({ query: {} }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
  res = response();
  await ctrl.getStudentById({ params: { id: student._id } }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
});

test("attendance mark, report, and history redact nested credentials", async () => {
  const ctrl = loadController("attendanceController.js", store);
  let res = response();
  await ctrl.markAttendance({ body: { studentId: student._id, subjectId: subject._id, date: "2026-01-01", status: "Present" } }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
  res = response();
  await ctrl.getAttendance({ query: { date: "2026-01-01" } }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
  res = response();
  await ctrl.getStudentAttendance({ params: { studentId: student._id } }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
});

test("student history omits nested credentials", async () => {
  const ctrl = loadController("studentPortalController.js", store);
  const res = response();
  await ctrl.getStudentHistory({ student: { id: student._id } }, res);
  assert.equal(res.code, 200); doesNotExpose(res);
});

test("attendance rejects invalid calendar dates and nonexistent students", async () => {
  const ctrl = loadController("attendanceController.js", store);
  let res = response();
  await ctrl.markAttendance({ body: { studentId: student._id, subjectId: subject._id, date: "2026-02-31", status: "Present" } }, res);
  assert.equal(res.code, 400);
  res = response();
  await ctrl.markAttendance({ body: { studentId: "missing", subjectId: subject._id, date: "2026-01-01", status: "Present" } }, res);
  assert.equal(res.code, 404);
});

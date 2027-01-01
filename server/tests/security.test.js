const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { publicStudent, publicAttendance } = require("../controllers/publicRecords");
const { getJwtSecret } = require("../config/security");

test("public student responses allow only UI fields", () => {
  const source = { _id: "fixture", name: "Synthetic Student", rollNo: "DEMO-01", branch: "CSE", year: 3, password: "synthetic-test-only", passwordHash: "synthetic-hash", extra: "private" };
  const safe = publicStudent(source);
  assert.deepEqual(safe, { _id: "fixture", name: "Synthetic Student", rollNo: "DEMO-01", branch: "CSE", year: 3 });
  assert.ok(source.password);
});

test("nested attendance records never contain stored student credentials", () => {
  const record = { _id: "record", studentId: { _id: "fixture", name: "Synthetic Student", password: "synthetic-test-only" }, subjectId: { _id: "sub", code: "DEMO" }, date: "2026-01-01", status: "Present" };
  assert.equal(Object.hasOwn(publicAttendance(record).studentId, "password"), false);
  assert.equal(publicAttendance({ ...record, studentId: "fixture" }).studentId, "fixture");
});

test("JWT has no fallback to a shared or short secret", () => {
  const original = process.env.JWT_SECRET;
  try {
    delete process.env.JWT_SECRET;
    assert.throws(getJwtSecret, /JWT_SECRET/);
    process.env.JWT_SECRET = "short";
    assert.throws(getJwtSecret, /JWT_SECRET/);
    const secret = crypto.randomBytes(32).toString("hex");
    process.env.JWT_SECRET = secret;
    assert.equal(getJwtSecret(), secret);
  } finally {
    if (original === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = original;
  }
});

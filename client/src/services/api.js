import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginFaculty = (email, password) =>
  api.post("/faculty/login", { email, password });

export const loginStudent = (rollNo, password) =>
  api.post("/student/login", { rollNo, password });

export const getStudents = (search = "") =>
  api.get(`/students${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const getSubjects = () => api.get("/subjects");

export const getTimetable = (day = "") =>
  api.get(`/subjects/timetable${day ? `?day=${encodeURIComponent(day)}` : ""}`);

export const markAttendance = (studentId, date, status, subjectId) =>
  api.post("/attendance", { studentId, subjectId, date, status });

export const getAttendanceByDate = (date, subjectId = "") =>
  api.get(
    `/attendance${date ? `?date=${encodeURIComponent(date)}` : ""}${
      subjectId ? `${date ? "&" : "?"}subjectId=${encodeURIComponent(subjectId)}` : ""
    }`
  );

export const getStudentAttendance = (studentId) =>
  api.get(`/attendance/${studentId}`);

export const getStudentPortal = () => api.get("/student/me");

export const getStudentHistory = () => api.get("/student/history");

export const getStudentTimetable = (day = "") =>
  api.get(`/student/timetable${day ? `?day=${encodeURIComponent(day)}` : ""}`);

export default api;

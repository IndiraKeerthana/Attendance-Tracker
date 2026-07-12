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

export const getStudents = (search = "") =>
  api.get(`/students${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const markAttendance = (studentId, date, status) =>
  api.post("/attendance", { studentId, date, status });

export const getAttendanceByDate = (date) =>
  api.get(`/attendance${date ? `?date=${date}` : ""}`);

export const getStudentAttendance = (studentId) =>
  api.get(`/attendance/${studentId}`);

export default api;

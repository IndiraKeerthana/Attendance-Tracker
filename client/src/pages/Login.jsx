import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginFaculty, loginStudent } from "../services/api";

export default function Login() {
  const [mode, setMode] = useState("faculty");
  const [email, setEmail] = useState("faculty@college.edu");
  const [rollNo, setRollNo] = useState("22CS001");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "faculty") {
        const { data } = await loginFaculty(email, password);
        localStorage.setItem("token", data.token);
        localStorage.removeItem("student");
        localStorage.setItem("faculty", JSON.stringify(data.faculty));
        localStorage.setItem("authUser", JSON.stringify(data.faculty));
        navigate("/dashboard");
      } else {
        const { data } = await loginStudent(rollNo, password);
        localStorage.setItem("token", data.token);
        localStorage.removeItem("faculty");
        localStorage.setItem("student", JSON.stringify(data.student));
        localStorage.setItem("authUser", JSON.stringify(data.student));
        navigate("/student-dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-8 w-full max-w-sm"
      >
        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setMode("faculty")}
            className={`flex-1 rounded px-3 py-2 text-sm font-medium ${
              mode === "faculty" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700"
            }`}
          >
            Faculty Login
          </button>
          <button
            type="button"
            onClick={() => setMode("student")}
            className={`flex-1 rounded px-3 py-2 text-sm font-medium ${
              mode === "student" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700"
            }`}
          >
            Student Login
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">
          {mode === "faculty" ? "Faculty Login" : "Student Login"}
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 text-sm px-3 py-2 rounded mb-4">
            {error}
          </div>
        )}

        {mode === "faculty" ? (
          <>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </>
        ) : (
          <>
            <label className="block text-sm font-medium mb-1">Roll No</label>
            <input
              type="text"
              value={rollNo}
              onChange={(e) => setRollNo(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </>
        )}

        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-xs text-gray-500 mt-4 text-center">
          {mode === "faculty"
            ? "Demo: faculty@college.edu / faculty123"
            : "Demo: 22CS001 / 22CS001@student"}
        </p>
      </form>
    </div>
  );
}

import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const authUser = JSON.parse(localStorage.getItem("authUser") || "null");
  const faculty = JSON.parse(localStorage.getItem("faculty") || "null");
  const student = JSON.parse(localStorage.getItem("student") || "null");
  const role = authUser?.role || faculty?.role || student?.role || null;
  const displayName =
    role === "student"
      ? student?.name || authUser?.name || ""
      : faculty?.name || authUser?.name || student?.name || "";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("faculty");
    localStorage.removeItem("student");
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <Link to={role === "student" ? "/student-dashboard" : "/dashboard"} className="text-xl font-bold">
        Student Attendance System
      </Link>
      <div className="flex items-center gap-4 text-sm">
        {role === "faculty" && (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/timetable" className="hover:underline">Timetable</Link>
            <Link to="/students" className="hover:underline">Students</Link>
            <Link to="/attendance" className="hover:underline">Mark Attendance</Link>
            <Link to="/reports" className="hover:underline">Reports</Link>
            <span className="opacity-80">Hi, {displayName}</span>
            <button
              onClick={handleLogout}
              className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        )}
        {role === "student" && (
          <>
            <Link to="/student-dashboard" className="hover:underline">My Dashboard</Link>
            <span className="opacity-80">Hi, {displayName}</span>
            <button
              onClick={handleLogout}
              className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

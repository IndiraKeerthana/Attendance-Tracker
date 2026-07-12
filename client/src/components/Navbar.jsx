import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const faculty = JSON.parse(localStorage.getItem("faculty") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("faculty");
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <Link to="/dashboard" className="text-xl font-bold">
        Student Attendance System
      </Link>
      <div className="flex items-center gap-4 text-sm">
        {faculty && (
          <>
            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            <Link to="/timetable" className="hover:underline">Timetable</Link>
            <Link to="/students" className="hover:underline">Students</Link>
            <Link to="/attendance" className="hover:underline">Mark Attendance</Link>
            <Link to="/reports" className="hover:underline">Reports</Link>
            <span className="opacity-80">Hi, {faculty.name}</span>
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

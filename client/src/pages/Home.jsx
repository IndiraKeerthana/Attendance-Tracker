import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-4xl font-bold mb-4">Student Attendance System</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        A simple full-stack app for faculty to mark and track student attendance.
      </p>
      <Link
        to="/login"
        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
      >
        Faculty Login
      </Link>
    </div>
  );
}

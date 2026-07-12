import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStudents, getAttendanceByDate } from "../services/api";

export default function Dashboard() {
  const [totalStudents, setTotalStudents] = useState(0);
  const [presentToday, setPresentToday] = useState(0);
  const [absentToday, setAbsentToday] = useState(0);
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    getStudents().then((res) => setTotalStudents(res.data.length));
    getAttendanceByDate(today).then((res) => {
      const records = res.data.records;
      setPresentToday(records.filter((r) => r.status === "Present").length);
      setAbsentToday(records.filter((r) => r.status === "Absent").length);
    });
  }, []);

  const cards = [
    { label: "Total Students", value: totalStudents, color: "bg-indigo-100 text-indigo-700" },
    { label: "Present Today", value: presentToday, color: "bg-green-100 text-green-700" },
    { label: "Absent Today", value: absentToday, color: "bg-red-100 text-red-700" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Faculty Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className={`rounded-lg p-6 shadow ${c.color}`}>
            <p className="text-sm font-medium">{c.label}</p>
            <p className="text-3xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/students"
          className="bg-white shadow px-6 py-4 rounded-lg hover:shadow-md flex-1 min-w-[200px] text-center"
        >
          View Student List
        </Link>
        <Link
          to="/attendance"
          className="bg-white shadow px-6 py-4 rounded-lg hover:shadow-md flex-1 min-w-[200px] text-center"
        >
          Mark Attendance
        </Link>
        <Link
          to="/reports"
          className="bg-white shadow px-6 py-4 rounded-lg hover:shadow-md flex-1 min-w-[200px] text-center"
        >
          View Reports
        </Link>
      </div>
    </div>
  );
}

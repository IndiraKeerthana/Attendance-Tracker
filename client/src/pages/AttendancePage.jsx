import { useEffect, useState } from "react";
import { getStudents, markAttendance, getAttendanceByDate } from "../services/api";

export default function AttendancePage() {
  const [students, setStudents] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const [studentsRes, attendanceRes] = await Promise.all([
      getStudents(),
      getAttendanceByDate(date),
    ]);
    setStudents(studentsRes.data);

    const map = {};
    attendanceRes.data.records.forEach((r) => {
      map[r.studentId._id] = r.status;
    });
    setStatusMap(map);
  };

  useEffect(() => {
    loadData();
  }, [date]);

  const handleMark = async (studentId, status) => {
    setSavingId(studentId);
    try {
      await markAttendance(studentId, date, status);
      setStatusMap((prev) => ({ ...prev, [studentId]: status }));
      setMessage(`Marked ${status} for ${date}`);
      setTimeout(() => setMessage(""), 2000);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h1 className="text-2xl font-bold">Mark Attendance</h1>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded px-3 py-2"
        />
      </div>

      {message && (
        <div className="bg-green-100 text-green-700 text-sm px-3 py-2 rounded mb-4">
          {message}
        </div>
      )}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3">Roll No</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t">
                <td className="px-4 py-3">{s.rollNo}</td>
                <td className="px-4 py-3">{s.name}</td>
                <td className="px-4 py-3">
                  {statusMap[s._id] ? (
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        statusMap[s._id] === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {statusMap[s._id]}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-xs">Not marked</span>
                  )}
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    disabled={savingId === s._id}
                    onClick={() => handleMark(s._id, "Present")}
                    className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 disabled:opacity-50"
                  >
                    Present
                  </button>
                  <button
                    disabled={savingId === s._id}
                    onClick={() => handleMark(s._id, "Absent")}
                    className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 disabled:opacity-50"
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

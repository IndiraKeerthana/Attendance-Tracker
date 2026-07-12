import { useEffect, useMemo, useState } from "react";
import { getStudentHistory, getStudentTimetable } from "../services/api";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function StudentDashboard() {
  const [day, setDay] = useState(new Date().toLocaleDateString("en-US", { weekday: "long" }));
  const [student, setStudent] = useState(null);
  const [summary, setSummary] = useState(null);
  const [records, setRecords] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([getStudentHistory(), getStudentTimetable(day)]).then(([historyRes, timetableRes]) => {
      setStudent(historyRes.data.student);
      setSummary(historyRes.data.summary);
      setRecords(historyRes.data.records || []);
      setTimetable(timetableRes.data.timetable || []);
      setLoading(false);
    });
  }, [day]);

  const subjectCards = useMemo(() => summary?.subjectSummary || [], [summary]);

  const exportCSV = () => {
    const header = "Roll No,Name,Subject,Date,Status\n";
    const rows = records
      .map((record) => `${record.studentId.rollNo},${record.studentId.name},${record.subjectId?.code || ""},${record.date},${record.status}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${student?.rollNo || "student"}-attendance.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            {student ? `${student.name} · ${student.rollNo}` : "Loading student profile..."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="border rounded px-3 py-2"
          >
            {days.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <button
            onClick={exportCSV}
            disabled={!records.length}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50 text-sm"
          >
            Export My Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Attendance %</p>
          <p className="text-3xl font-bold text-indigo-700">{summary?.percentage ?? 0}%</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Present</p>
          <p className="text-3xl font-bold text-green-700">{summary?.presentClasses ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Absent</p>
          <p className="text-3xl font-bold text-red-700">{summary?.absentClasses ?? 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Total Classes</p>
          <p className="text-3xl font-bold text-gray-800">{summary?.totalClasses ?? 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <section className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">My Attendance History</h2>
            <span className="text-xs text-gray-500">Latest first</span>
          </div>
          <div className="overflow-auto max-h-[440px]">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600 sticky top-0">
                <tr>
                  <th className="px-3 py-2">Subject</th>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="3" className="px-3 py-4 text-center text-gray-400">
                      Loading...
                    </td>
                  </tr>
                ) : records.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-3 py-4 text-center text-gray-400">
                      No attendance records yet.
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={record._id} className="border-t">
                      <td className="px-3 py-2">
                        {record.subjectId?.code || "-"} {record.subjectId?.name ? `- ${record.subjectId.name}` : ""}
                      </td>
                      <td className="px-3 py-2">{record.date}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            record.status === "Present"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Subject Report</h2>
            <span className="text-xs text-gray-500">Attendance by class</span>
          </div>
          <div className="space-y-3 max-h-[440px] overflow-auto pr-1">
            {subjectCards.length === 0 ? (
              <p className="text-sm text-gray-400">No subject summary yet.</p>
            ) : (
              subjectCards.map((subject) => (
                <div key={subject.subjectId} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-medium">
                        {subject.code} - {subject.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {subject.present}/{subject.total} present
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-indigo-700">{subject.percentage}%</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      <section className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div>
            <h2 className="text-xl font-semibold">Timetable for {day}</h2>
            <p className="text-sm text-gray-500">Classes you can attend today</p>
          </div>
        </div>
        {timetable.length === 0 ? (
          <p className="text-sm text-gray-400">No classes scheduled for this day.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {timetable.map((entry) => (
              <div key={entry._id} className="border rounded-lg p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium">
                    {entry.subject?.code} - {entry.subject?.name}
                  </div>
                  <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">
                    {entry.period}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mt-1">Room: {entry.room}</div>
                <div className="text-sm text-gray-500">Faculty: {entry.subject?.faculty}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
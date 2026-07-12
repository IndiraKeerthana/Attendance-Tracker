import { useEffect, useState } from "react";
import { getAttendanceByDate } from "../services/api";

export default function ReportsPage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getAttendanceByDate(date).then((res) => {
      setRecords(res.data.records);
      setLoading(false);
    });
  }, [date]);

  const presentCount = records.filter((r) => r.status === "Present").length;
  const total = records.length;
  const percentage = total ? ((presentCount / total) * 100).toFixed(1) : "0.0";

  const exportCSV = () => {
    const header = "Roll No,Name,Date,Status\n";
    const rows = records
      .map((r) => `${r.studentId.rollNo},${r.studentId.name},${r.date},${r.status}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${date}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h1 className="text-2xl font-bold">Attendance Report</h1>
        <div className="flex gap-2 items-center">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <button
            onClick={exportCSV}
            disabled={!records.length}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50 text-sm"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-indigo-50 text-indigo-800 px-4 py-3 rounded mb-4 text-sm">
        {total} marked · {presentCount} present · Attendance rate: {percentage}%
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-4 py-3">Roll No</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="px-4 py-4 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-4 text-center text-gray-400">
                  No attendance marked for this date.
                </td>
              </tr>
            ) : (
              records.map((r) => (
                <tr key={r._id} className="border-t">
                  <td className="px-4 py-3">{r.studentId.rollNo}</td>
                  <td className="px-4 py-3">{r.studentId.name}</td>
                  <td className="px-4 py-3">{r.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        r.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

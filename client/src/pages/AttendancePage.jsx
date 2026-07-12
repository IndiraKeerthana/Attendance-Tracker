import { useEffect, useState } from "react";
import { getStudents, markAttendance, getAttendanceByDate, getTimetable, getSubjects } from "../services/api";

const getDayName = (dateString) =>
  new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", { weekday: "long" });

export default function AttendancePage() {
  const [students, setStudents] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [subjects, setSubjects] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState("");
  const dayName = getDayName(date);

  const loadData = async () => {
    const [studentsRes, attendanceRes, subjectsRes, timetableRes] = await Promise.all([
      getStudents(),
      getAttendanceByDate(date, selectedSubjectId),
      getSubjects(),
      getTimetable(dayName),
    ]);
    setStudents(studentsRes.data);
    setSubjects(subjectsRes.data);
    setTimetable(timetableRes.data.timetable || []);

    const map = {};
    attendanceRes.data.records.forEach((r) => {
      map[r.studentId._id] = r.status;
    });
    setStatusMap(map);
  };

  useEffect(() => {
    loadData();
  }, [date, selectedSubjectId]);

  const selectedSubject = subjects.find((subject) => subject._id === selectedSubjectId) || null;
  const selectedTimetableEntry = timetable.find((entry) => entry.subject?._id === selectedSubjectId) || null;

  const subjectOptions = subjects.map((subject) => ({
    id: subject._id,
    label: `${subject.code} - ${subject.name}${
      timetable.some((entry) => entry.subject?._id === subject._id)
        ? ` · Scheduled today`
        : ""
    }`,
  }));

  const handleMark = async (studentId, status) => {
    setSavingId(studentId);
    try {
      await markAttendance(studentId, date, status, selectedSubjectId);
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
        <div>
          <h1 className="text-2xl font-bold">Mark Attendance</h1>
          <p className="text-sm text-gray-500">{dayName} timetable</p>
        </div>
        <div className="flex gap-2 items-center flex-wrap">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="border rounded px-3 py-2 min-w-[280px]"
          >
            <option value="">Select subject</option>
            {subjectOptions.map((entry) => (
              <option key={entry.id || entry.label} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-indigo-50 text-indigo-800 px-4 py-3 rounded mb-4 text-sm">
        {selectedSubjectId
          ? `Marking attendance for ${selectedSubject?.code || "selected subject"}${selectedTimetableEntry ? ` in ${selectedTimetableEntry.room}` : ""}`
          : `Choose any subject to mark attendance. ${dayName}'s timetable is shown below for reference.`}
      </div>

      {message && (
        <div className="bg-green-100 text-green-700 text-sm px-3 py-2 rounded mb-4">
          {message}
        </div>
      )}

      <div className="mb-4 bg-white shadow rounded-lg p-4">
        <h2 className="font-semibold mb-3">Today&apos;s timetable</h2>
        {timetable.length === 0 ? (
          <p className="text-sm text-gray-500">No classes are scheduled for {dayName}.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {timetable.map((entry) => (
              <button
                key={entry._id}
                onClick={() => setSelectedSubjectId(entry.subject?._id || "")}
                className={`text-left border rounded-lg p-3 transition ${
                  selectedSubjectId === entry.subject?._id
                    ? "border-indigo-600 bg-indigo-50"
                    : "hover:border-indigo-300"
                }`}
              >
                <div className="text-sm font-semibold">
                  {entry.subject?.code} - {entry.subject?.name}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {entry.period} · {entry.room}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Tap to choose this class for attendance
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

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
                    disabled={savingId === s._id || !selectedSubjectId}
                    onClick={() => handleMark(s._id, "Present")}
                    className="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 disabled:opacity-50"
                  >
                    Present
                  </button>
                  <button
                    disabled={savingId === s._id || !selectedSubjectId}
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

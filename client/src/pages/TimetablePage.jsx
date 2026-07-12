import { useEffect, useMemo, useState } from "react";
import { getTimetable } from "../services/api";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState("");
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    setSelectedDay(today);
  }, []);

  useEffect(() => {
    if (!selectedDay) {
      return;
    }
    getTimetable(selectedDay).then((res) => setTimetable(res.data.timetable || []));
  }, [selectedDay]);

  const grouped = useMemo(() => {
    return days.reduce((acc, day) => {
      acc[day] = day === selectedDay ? timetable : [];
      return acc;
    }, {});
  }, [selectedDay, timetable]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold">CSE Timetable</h1>
          <p className="text-sm text-gray-500">Subject schedule for attendance marking</p>
        </div>
        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className="border rounded px-3 py-2"
        >
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(grouped).map(([day, entries]) => (
          <div key={day} className="bg-white shadow rounded-lg p-4">
            <h2 className="font-semibold mb-3">{day}</h2>
            {day !== selectedDay ? (
              <p className="text-sm text-gray-400">Select this day to view classes.</p>
            ) : entries.length === 0 ? (
              <p className="text-sm text-gray-400">No classes scheduled.</p>
            ) : (
              <div className="space-y-3">
                {entries.map((entry) => (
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
          </div>
        ))}
      </div>
    </div>
  );
}
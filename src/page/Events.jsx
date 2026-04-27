import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const addEvent = (e) => {
    e.preventDefault();
    if (!title || !date || !location) return;

    setEvents([
      { id: Date.now(), title, date, location },
      ...events,
    ]);

    setTitle("");
    setDate("");
    setLocation("");
  };

  const deleteEvent = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  // Chart data
  const chartData = {
    labels: events.map((e) => e.title),
    datasets: [
      {
        label: "Events",
        data: events.map(() => 1),
      },
    ],
  };

  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto">

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          📦 Total Events: {events.length}
        </div>
        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          📅 Upcoming: {events.length}
        </div>
        <div className="p-6 bg-white/5 rounded-xl border border-white/10">
          📍 Locations: {new Set(events.map(e => e.location)).size}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10 mb-8">
        <Bar data={chartData} />
      </div>

      {/* Form */}
      <form onSubmit={addEvent} className="grid md:grid-cols-3 gap-4 mb-6">
        <input
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 bg-white/10 rounded"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="p-2 bg-white/10 rounded"
        />
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="p-2 bg-white/10 rounded"
        />
        <button className="col-span-3 bg-gradient-to-r from-blue-500 to-purple-600 py-2 rounded">
          Add Event
        </button>
      </form>

      {/* Events */}
      <div className="space-y-4">
        {events.map((e) => (
          <div
            key={e.id}
            className="flex justify-between bg-white/10 p-4 rounded"
          >
            <div>
              <h3>{e.title}</h3>
              <p className="text-sm text-gray-400">
                {e.date} • {e.location}
              </p>
            </div>

            <button
              onClick={() => deleteEvent(e.id)}
              className="text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
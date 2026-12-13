import { useState } from "react";
import { useApp } from "./store.jsx";
import EventCard from "./EventCard.jsx";

export default function AllEvents() {
  const { events } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(events.map((e) => e.category))];
  const list = events
    .filter((e) => (cat === "All" || e.category === cat) && (e.title + " " + e.venue).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Events</h1>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input className="input" placeholder="Search by title or venue" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input sm:w-48" value={cat} onChange={(e) => setCat(e.target.value)}>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {list.length === 0 ? (
        <p className="text-mist">No events match your search.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      )}
    </div>
  );
}

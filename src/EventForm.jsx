import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "./store.jsx";

const blank = { title: "", date: "", time: "", venue: "", category: "", capacity: 50, description: "" };

export default function EventForm() {
  const { id } = useParams();
  const nav = useNavigate();
  const { events, saveEvent } = useApp();
  const existing = events.find((x) => String(x.id) === id);
  const [f, setF] = useState(existing || blank);
  const set = (k) => (x) => setF({ ...f, [k]: x.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    saveEvent({ ...f, capacity: Number(f.capacity) });
    nav("/admin");
  };

  return (
    <form onSubmit={submit} className="card max-w-lg mx-auto space-y-4">
      <h1 className="text-xl font-bold">{existing ? "Edit event" : "Add event"}</h1>
      <div><label className="label">Title</label><input required className="input" value={f.title} onChange={set("title")} /></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="label">Date</label><input required type="date" className="input" value={f.date} onChange={set("date")} /></div>
        <div><label className="label">Time</label><input required type="time" className="input" value={f.time} onChange={set("time")} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="label">Venue</label><input required className="input" value={f.venue} onChange={set("venue")} /></div>
        <div><label className="label">Category</label><input required className="input" value={f.category} onChange={set("category")} /></div>
      </div>
      <div><label className="label">Capacity</label><input required min="1" type="number" className="input" value={f.capacity} onChange={set("capacity")} /></div>
      <div><label className="label">Description</label><textarea required rows="3" className="input" value={f.description} onChange={set("description")} /></div>
      <div className="flex gap-3">
        <button className="btn">Save</button>
        <Link to="/admin" className="btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}

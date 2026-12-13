import { Link } from "react-router-dom";
import { useApp } from "./store.jsx";

export default function AdminDashboard() {
  const { events, regs, deleteEvent } = useApp();

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Link to="/admin/events/new" className="btn">+ Add event</Link>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="card"><p className="label">Total events</p><p className="text-2xl text-ember font-bold">{events.length}</p></div>
        <div className="card"><p className="label">Total registrations</p><p className="text-2xl text-moss font-bold">{regs.length}</p></div>
      </div>
      <div className="space-y-3">
        {events.map((e) => (
          <div key={e.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{e.title}</p>
              <p className="text-sm text-mist">
                {e.date} · {regs.filter((r) => r.eventId === e.id).length}/{e.capacity} registered
              </p>
            </div>
            <div className="flex gap-2">
              <Link to={`/admin/events/${e.id}/edit`} className="btn-ghost">Edit</Link>
              <button className="btn-ghost" onClick={() => window.confirm(`Delete "${e.title}"?`) && deleteEvent(e.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

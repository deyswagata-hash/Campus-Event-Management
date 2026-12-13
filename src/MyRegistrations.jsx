import { Link } from "react-router-dom";
import { useApp } from "./store.jsx";

export default function MyRegistrations() {
  const { events, regs, user, cancel } = useApp();
  const mine = user.email ? regs.filter((r) => r.email === user.email) : [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Registrations</h1>
      {mine.length === 0 ? (
        <p className="text-mist">Nothing here yet. <Link to="/events" className="text-moss">Find an event</Link> to register.</p>
      ) : (
        <div className="space-y-3">
          {mine.map((r) => {
            const e = events.find((x) => x.id === r.eventId);
            if (!e) return null;
            return (
              <div key={r.id} className="card flex items-center justify-between gap-3">
                <div>
                  <Link to={`/events/${e.id}`} className="font-semibold hover:text-moss">{e.title}</Link>
                  <p className="text-sm text-mist">{e.date} · {e.time} · {e.venue}</p>
                </div>
                <button className="btn-ghost" onClick={() => cancel(r.id)}>Cancel</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

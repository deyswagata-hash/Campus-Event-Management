import { Link, useParams } from "react-router-dom";
import { useApp } from "./store.jsx";
import { catColor, DateBadge } from "./EventCard.jsx";

export default function EventDetails() {
  const { id } = useParams();
  const { events, regs, user } = useApp();
  const e = events.find((x) => String(x.id) === id);
  if (!e) return <p className="text-mist">Event not found. <Link to="/events" className="text-moss">Back to events</Link></p>;
  const taken = regs.filter((r) => r.eventId === e.id).length;
  const left = e.capacity - taken;
  const done = user.email && regs.some((r) => r.eventId === e.id && r.email === user.email);
  const c = catColor(e.category);

  return (
    <div className="card p-0 overflow-hidden">
      <div className="p-6 flex gap-4 items-center" style={{ background: `linear-gradient(135deg, ${c}33, transparent)` }}>
        <DateBadge date={e.date} color={c} />
        <div>
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: c + "22", color: c }}>{e.category}</span>
          <h1 className="text-2xl font-bold mt-1.5">{e.title}</h1>
        </div>
      </div>
      <div className="p-6">
        <p className="text-mist">{e.description}</p>
        <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
          {[["📅", "Date", e.date], ["⏰", "Time", e.time], ["📍", "Venue", e.venue], ["🎟️", "Seats left", `${left} / ${e.capacity}`]].map(([i, l, v]) => (
            <div key={l} className="rounded-xl bg-ink border border-line p-3">
              <p className="label">{i} {l}</p><p className="font-medium">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-3 items-center">
          {done ? (
            <span className="text-moss text-sm">✓ You are registered</span>
          ) : left > 0 ? (
            <Link to={`/register/${e.id}`} className="btn">Register now</Link>
          ) : (
            <span className="text-ember text-sm">This event is full</span>
          )}
          <Link to="/events" className="btn-ghost">Back</Link>
        </div>
      </div>
    </div>
  );
}

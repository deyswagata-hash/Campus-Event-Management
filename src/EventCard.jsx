import { Link } from "react-router-dom";
import { useApp } from "./store.jsx";

const palette = ["#7fd1b9", "#f0a35e", "#e88aa6", "#8fb4f0", "#c9a6f0"];
export const catColor = (c = "") => palette[[...c].reduce((a, ch) => a + ch.charCodeAt(0), 0) % palette.length];

export function DateBadge({ date, color }) {
  const d = new Date(date + "T00:00");
  return (
    <div className="shrink-0 w-14 h-16 rounded-xl flex flex-col items-center justify-center" style={{ background: color + "22", color }}>
      <span className="text-xl font-bold leading-none">{d.getDate()}</span>
      <span className="text-xs uppercase mt-1">{d.toLocaleString("en", { month: "short" })}</span>
    </div>
  );
}

export default function EventCard({ e }) {
  const { regs } = useApp();
  const taken = regs.filter((r) => r.eventId === e.id).length;
  const left = e.capacity - taken;
  const c = catColor(e.category);
  return (
    <Link to={`/events/${e.id}`} className="card block hover:-translate-y-1 hover:border-moss">
      <div className="flex gap-3">
        <DateBadge date={e.date} color={c} />
        <div className="min-w-0">
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: c + "22", color: c }}>{e.category}</span>
          <h3 className="font-semibold mt-1.5 truncate">{e.title}</h3>
          <p className="text-sm text-mist truncate">📍 {e.venue} · {e.time}</p>
        </div>
      </div>
      <div className="mt-4 h-1.5 rounded-full bg-ink overflow-hidden">
        <div className="h-full rounded-full" style={{ width: Math.max(4, (taken / e.capacity) * 100) + "%", background: c }} />
      </div>
      <p className="text-xs mt-2 text-mist">{left > 0 ? `${left} of ${e.capacity} seats left` : "Fully booked"}</p>
    </Link>
  );
}

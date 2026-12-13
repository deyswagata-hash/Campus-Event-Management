import { Link } from "react-router-dom";
import { useApp } from "./store.jsx";

export default function StudentDashboard() {
  const { events, regs, user } = useApp();
  const mine = user.email ? regs.filter((r) => r.email === user.email) : [];
  const upcoming = mine
    .map((r) => events.find((e) => e.id === r.eventId))
    .filter(Boolean)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <h1 className="text-2xl font-bold">Hi{user.name ? `, ${user.name}` : ""} 👋</h1>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="card"><p className="label">My registrations</p><p className="text-2xl text-moss font-bold">{mine.length}</p></div>
        <div className="card"><p className="label">Events available</p><p className="text-2xl text-ember font-bold">{events.length}</p></div>
      </div>
      <h2 className="text-lg font-semibold mt-6 mb-3">Your next events</h2>
      {upcoming.length === 0 ? (
        <p className="text-mist">You haven't registered for anything. <Link to="/events" className="text-moss">Browse events</Link></p>
      ) : (
        <div className="space-y-2">
          {upcoming.slice(0, 3).map((e) => (
            <Link key={e.id} to={`/events/${e.id}`} className="card block hover:border-moss">
              <span className="font-semibold">{e.title}</span>
              <span className="text-sm text-mist"> · {e.date}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

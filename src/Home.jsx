import { Link } from "react-router-dom";
import { useApp } from "./store.jsx";
import EventCard from "./EventCard.jsx";

export default function Home() {
  const { events, regs } = useApp();
  const next = [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  const tiles = [
    ["🔍", "Discover", "Browse and filter every event on campus."],
    ["✅", "Register", "Reserve your seat in under a minute."],
    ["📋", "Track", "See all your registrations in one place."],
  ];
  return (
    <div>
      <section
        className="rounded-3xl border border-line px-6 py-12 sm:py-16 text-center"
        style={{ background: "radial-gradient(circle at 20% 0%, #1f4a40 0%, transparent 55%), radial-gradient(circle at 90% 100%, #5a3a1c 0%, transparent 50%), #121b19" }}
      >
        <p className="text-moss text-sm tracking-widest uppercase">Campus Event Management</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mt-3 leading-tight">
          Find. Register. <span className="text-ember">Show up.</span>
        </h1>
        <p className="text-mist mt-4 max-w-md mx-auto">Everything happening on campus, one tap away.</p>
        <div className="mt-7 flex gap-3 justify-center">
          <Link to="/events" className="btn">Browse events</Link>
          <Link to="/my-registrations" className="btn-ghost">My registrations</Link>
        </div>
        <div className="mt-10 flex justify-center gap-8 sm:gap-14">
          {[["Events", events.length], ["Registrations", regs.length], ["Categories", new Set(events.map((e) => e.category)).size]].map(([l, n]) => (
            <div key={l}><p className="text-2xl font-bold text-moss">{n}</p><p className="text-xs text-mist">{l}</p></div>
          ))}
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3 mt-6">
        {tiles.map(([i, t, d]) => (
          <div key={t} className="card text-center">
            <div className="text-3xl">{i}</div>
            <p className="font-semibold mt-2">{t}</p>
            <p className="text-sm text-mist mt-1">{d}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-10 mb-3">
        <h2 className="text-xl font-bold">Coming up</h2>
        <Link to="/events" className="text-sm text-moss">See all →</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {next.map((e) => <EventCard key={e.id} e={e} />)}
      </div>
    </div>
  );
}

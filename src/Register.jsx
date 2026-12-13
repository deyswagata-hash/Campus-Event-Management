import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "./store.jsx";

export default function Register() {
  const { id } = useParams();
  const nav = useNavigate();
  const { events, regs, user, setUser, register } = useApp();
  const e = events.find((x) => String(x.id) === id);
  const [f, setF] = useState({ name: user.name, email: user.email, dept: "" });
  const [err, setErr] = useState("");
  if (!e) return <p className="text-mist">Event not found.</p>;

  const submit = (ev) => {
    ev.preventDefault();
    const taken = regs.filter((r) => r.eventId === e.id);
    if (taken.length >= e.capacity) return setErr("Sorry, this event is full.");
    if (taken.some((r) => r.email === f.email)) return setErr("This email is already registered.");
    register({ eventId: e.id, ...f });
    setUser({ ...user, name: f.name, email: f.email });
    nav("/my-registrations");
  };

  return (
    <form onSubmit={submit} className="card max-w-md mx-auto space-y-4">
      <h1 className="text-xl font-bold">Register for {e.title}</h1>
      <div><label className="label">Full name</label>
        <input required className="input" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} /></div>
      <div><label className="label">College email</label>
        <input required type="email" className="input" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} /></div>
      <div><label className="label">Department</label>
        <input required className="input" value={f.dept} onChange={(x) => setF({ ...f, dept: x.target.value })} /></div>
      {err && <p className="text-sm text-ember">{err}</p>}
      <div className="flex gap-3">
        <button className="btn">Confirm registration</button>
        <Link to={`/events/${e.id}`} className="btn-ghost">Cancel</Link>
      </div>
    </form>
  );
}

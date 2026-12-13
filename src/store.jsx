import { createContext, useContext, useEffect, useState } from "react";

const seed = [
  { id: 1, title: "Tech Fest 2027", date: "2027-01-18", time: "10:00", venue: "Main Auditorium", category: "Technical", capacity: 150, description: "A full day of hackathons, project demos and talks from industry guests." },
  { id: 2, title: "React Workshop", date: "2027-01-25", time: "14:00", venue: "Computer Lab 3", category: "Workshop", capacity: 40, description: "Hands-on session on hooks, routing and lazy loading in React." },
  { id: 3, title: "Annual Cultural Night", date: "2027-02-05", time: "18:00", venue: "Open Air Theatre", category: "Cultural", capacity: 300, description: "Music, dance and drama performances by students." },
  { id: 4, title: "Inter-College Cricket", date: "2027-02-12", time: "09:00", venue: "College Ground", category: "Sports", capacity: 100, description: "Knockout cricket tournament between nearby colleges." },
  { id: 5, title: "Career Guidance Seminar", date: "2027-02-20", time: "11:00", venue: "Seminar Hall", category: "Seminar", capacity: 120, description: "Placement tips, resume reviews and interview practice." },
];

const load = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
};

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [events, setEvents] = useState(() => load("cems_events", seed));
  const [regs, setRegs] = useState(() => load("cems_regs", []));
  const [user, setUser] = useState(() => load("cems_user", { name: "", email: "", role: "student" }));

  useEffect(() => localStorage.setItem("cems_events", JSON.stringify(events)), [events]);
  useEffect(() => localStorage.setItem("cems_regs", JSON.stringify(regs)), [regs]);
  useEffect(() => localStorage.setItem("cems_user", JSON.stringify(user)), [user]);

  const value = {
    events, regs, user, setUser,
    saveEvent: (e) =>
      setEvents((p) => (e.id ? p.map((x) => (x.id === e.id ? e : x)) : [...p, { ...e, id: Date.now() }])),
    deleteEvent: (id) => {
      setEvents((p) => p.filter((x) => x.id !== id));
      setRegs((p) => p.filter((r) => r.eventId !== id));
    },
    register: (r) => setRegs((p) => [...p, { ...r, id: Date.now() }]),
    cancel: (id) => setRegs((p) => p.filter((r) => r.id !== id)),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

import { lazy, Suspense } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import { useApp } from "./store.jsx";

const Home = lazy(() => import("./Home.jsx"));
const StudentDashboard = lazy(() => import("./StudentDashboard.jsx"));
const AllEvents = lazy(() => import("./AllEvents.jsx"));
const EventDetails = lazy(() => import("./EventDetails.jsx"));
const Register = lazy(() => import("./Register.jsx"));
const MyRegistrations = lazy(() => import("./MyRegistrations.jsx"));
const AdminDashboard = lazy(() => import("./AdminDashboard.jsx"));
const EventForm = lazy(() => import("./EventForm.jsx"));

export default function App() {
  const { user, setUser } = useApp();
  const admin = user.role === "admin";
  const link = ({ isActive }) =>
    "px-3 py-1.5 rounded-lg text-sm " + (isActive ? "bg-panel text-moss" : "text-mist hover:text-white");
  const Admin = ({ children }) => (admin ? children : <Navigate to="/" replace />);

  return (
    <div className="min-h-screen">
      <header className="border-b border-line sticky top-0 bg-ink/90 backdrop-blur z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center gap-2">
          <span className="mr-auto flex items-center gap-2 font-bold text-lg">
            <span className="w-8 h-8 rounded-xl flex items-center justify-center text-base" style={{ background: "linear-gradient(135deg,#7fd1b9,#f0a35e)" }}>🎓</span>
            Campus<span className="text-moss">Events</span>
          </span>
          <nav className="flex flex-wrap gap-1">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/events" className={link}>Events</NavLink>
            {admin ? (
              <NavLink to="/admin" className={link}>Admin</NavLink>
            ) : (
              <>
                <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
                <NavLink to="/my-registrations" className={link}>My Registrations</NavLink>
              </>
            )}
          </nav>
          <select
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
            className="input"
            style={{ width: "auto" }}
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Suspense fallback={<p className="text-mist">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/events" element={<AllEvents />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/register/:id" element={<Register />} />
            <Route path="/my-registrations" element={<MyRegistrations />} />
            <Route path="/admin" element={<Admin><AdminDashboard /></Admin>} />
            <Route path="/admin/events/new" element={<Admin><EventForm /></Admin>} />
            <Route path="/admin/events/:id/edit" element={<Admin><EventForm /></Admin>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="text-center text-xs text-mist py-8">Campus Event Management System · Built with React</footer>
    </div>
  );
}

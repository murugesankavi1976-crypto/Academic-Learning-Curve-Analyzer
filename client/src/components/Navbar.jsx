import { motion } from "framer-motion";
import { GraduationCap, LayoutDashboard, LineChart, LogOut } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const navClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-brand-600 text-white shadow"
      : "text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

export default function Navbar({ darkMode, onToggleDarkMode }) {
  const { user, logout } = useAuth();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <span className="rounded-xl bg-brand-600 p-2 text-white">
              <GraduationCap size={18} />
            </span>
            <div>
              <p className="text-base font-extrabold tracking-tight">ALCA</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Academic Learning Curve Analyzer</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <p className="hidden text-sm font-medium text-slate-500 dark:text-slate-300 sm:block">{user?.name}</p>
            <ThemeToggle darkMode={darkMode} onToggle={onToggleDarkMode} />
            <button
              onClick={logout}
              className="flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <NavLink to="/dashboard" className={navClass}>
            <LayoutDashboard size={16} /> Dashboard
          </NavLink>
          <NavLink to="/analytics" className={navClass}>
            <LineChart size={16} /> Analytics
          </NavLink>
        </div>
      </div>
    </motion.header>
  );
}

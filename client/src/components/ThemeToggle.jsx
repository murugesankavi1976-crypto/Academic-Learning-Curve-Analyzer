import { MoonStar, Sun } from "lucide-react";

export default function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition hover:-translate-y-0.5 hover:shadow dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      aria-label="Toggle dark mode"
    >
      {darkMode ? <Sun size={18} /> : <MoonStar size={18} />}
    </button>
  );
}

import { motion } from "framer-motion";

export default function StatCard({ title, value, hint, tone = "brand" }) {
  const toneClass =
    tone === "good"
      ? "from-emerald-500 to-teal-500"
      : tone === "warn"
        ? "from-amber-500 to-orange-500"
        : "from-brand-600 to-cyan-600";

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900"
    >
      <div className={`mb-4 h-1.5 w-24 rounded-full bg-gradient-to-r ${toneClass}`} />
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-slate-50">{value}</h3>
      {hint && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </motion.div>
  );
}

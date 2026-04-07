export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-8">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      <p className="text-sm font-medium text-slate-500 dark:text-slate-300">{label}</p>
    </div>
  );
}

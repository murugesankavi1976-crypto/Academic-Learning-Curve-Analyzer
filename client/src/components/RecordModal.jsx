import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const defaultForm = { subject: "", marks: "", semester: "", attendance: "" };

export default function RecordModal({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        subject: initialData.subject ?? "",
        marks: initialData.marks ?? "",
        semester: initialData.semester ?? "",
        attendance: initialData.attendance ?? ""
      });
    } else {
      setForm(defaultForm);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      subject: form.subject.trim(),
      marks: Number(form.marks),
      semester: Number(form.semester),
      attendance: Number(form.attendance)
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <motion.form
            initial={{ y: 20, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="text-xl font-extrabold">{initialData ? "Edit Record" : "Add New Record"}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Fill in academic details for analysis.</p>

            <div className="mt-4 space-y-3">
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Subject"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <input
                name="marks"
                value={form.marks}
                onChange={handleChange}
                required
                type="number"
                min="0"
                max="100"
                placeholder="Marks"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <input
                name="semester"
                value={form.semester}
                onChange={handleChange}
                required
                type="number"
                min="1"
                max="12"
                placeholder="Semester"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <input
                name="attendance"
                value={form.attendance}
                onChange={handleChange}
                required
                type="number"
                min="0"
                max="100"
                placeholder="Attendance (%)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                {initialData ? "Update" : "Create"}
              </motion.button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

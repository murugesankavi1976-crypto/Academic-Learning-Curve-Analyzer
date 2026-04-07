import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import toast from "react-hot-toast";
import api from "../services/api";
import StatCard from "../components/StatCard";
import RecordModal from "../components/RecordModal";
import LoadingSpinner from "../components/LoadingSpinner";
import { pageTransition, pageVariants } from "../animations/pageVariants";

export default function DashboardPage() {
  const [records, setRecords] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [recordsRes, analyticsRes] = await Promise.all([api.get("/records"), api.get("/records/analytics")]);
      setRecords(recordsRes.data);
      setAnalytics(analyticsRes.data);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onSaveRecord = async (formData) => {
    try {
      if (editing) {
        await api.put(`/records/${editing._id}`, formData);
        toast.success("Record updated");
      } else {
        await api.post("/records", formData);
        toast.success("Record created");
      }
      setModalOpen(false);
      setEditing(null);
      fetchData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to save record");
    }
  };

  const onDeleteRecord = async (id) => {
    try {
      await api.delete(`/records/${id}`);
      toast.success("Record deleted");
      fetchData();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to delete record");
    }
  };

  const latestRecords = useMemo(() => records.slice(0, 6), [records]);

  if (loading) return <LoadingSpinner label="Loading dashboard..." />;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="mx-auto max-w-6xl px-4 py-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your academic overview at a glance.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
        >
          <Plus size={18} /> Add Record
        </motion.button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Subjects" value={analytics?.totalSubjects ?? 0} />
        <StatCard title="Average Marks" value={analytics?.averageMarks ?? 0} hint="/100" tone="good" />
        <StatCard title="Latest Performance" value={analytics?.latestPerformance ?? 0} hint="Most recent entry" />
        <StatCard
          title="Performance Status"
          value={analytics?.performanceStatus ?? "Stable"}
          tone={analytics?.performanceStatus === "Declining" ? "warn" : "good"}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="mb-4 text-lg font-bold">Semester-wise Performance</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={analytics?.semesterPerformance || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
                <XAxis dataKey="semester" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="averageMarks" stroke="#1768d9" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
        >
          <h3 className="mb-4 text-lg font-bold">Subject-wise Marks</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={analytics?.subjectPerformance || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="averageMarks" fill="#2c86f5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-bold">Latest Records</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="text-slate-500 dark:text-slate-400">
              <tr>
                <th className="p-2">Subject</th>
                <th className="p-2">Marks</th>
                <th className="p-2">Semester</th>
                <th className="p-2">Attendance</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {latestRecords.map((record) => (
                <tr key={record._id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-2 font-medium">{record.subject}</td>
                  <td className="p-2">{record.marks}</td>
                  <td className="p-2">{record.semester}</td>
                  <td className="p-2">{record.attendance}%</td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditing(record);
                          setModalOpen(true);
                        }}
                        className="rounded-md bg-blue-100 p-1.5 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-300"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => onDeleteRecord(record._id)}
                        className="rounded-md bg-rose-100 p-1.5 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/40 dark:text-rose-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {latestRecords.length === 0 && (
                <tr>
                  <td className="p-3 text-slate-500" colSpan={5}>
                    No records yet. Add your first record.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <RecordModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={onSaveRecord} initialData={editing} />
    </motion.div>
  );
}

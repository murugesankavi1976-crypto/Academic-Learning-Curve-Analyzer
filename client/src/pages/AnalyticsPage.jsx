import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import toast from "react-hot-toast";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { pageTransition, pageVariants } from "../animations/pageVariants";

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, recordsRes] = await Promise.all([api.get("/records/analytics"), api.get("/records")]);
      setAnalytics(analyticsRes.data);
      setRecords(recordsRes.data);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not load analytics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const downloadReport = () => {
    if (!analytics) return;

    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Academic Learning Curve Analyzer Report", 14, 16);
    doc.setFontSize(11);
    doc.text(`Average Marks: ${analytics.averageMarks}`, 14, 27);
    doc.text(`Performance Status: ${analytics.performanceStatus}`, 14, 34);
    doc.text(`Latest Performance: ${analytics.latestPerformance}`, 14, 41);
    doc.text(`AI Suggestion: ${analytics.suggestion}`, 14, 48, { maxWidth: 180 });

    autoTable(doc, {
      startY: 58,
      head: [["Subject", "Marks", "Semester", "Attendance"]],
      body: records.map((r) => [r.subject, r.marks, r.semester, `${r.attendance}%`])
    });

    doc.save("alca-report.pdf");
  };

  if (loading) return <LoadingSpinner label="Generating insights..." />;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="mx-auto max-w-5xl px-4 py-6"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Analytics</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Smart summary of your academic curve.</p>
          </div>
          <button
            onClick={downloadReport}
            className="flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
          >
            <Download size={16} /> Download PDF
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">Average Marks</p>
            <p className="text-3xl font-extrabold">{analytics?.averageMarks ?? 0}</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">Performance Trend</p>
            <p className="text-3xl font-extrabold">{analytics?.performanceStatus ?? "Stable"}</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/40 dark:bg-amber-900/20">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">AI Suggestion</p>
          <p className="mt-1 text-sm text-amber-900 dark:text-amber-100">{analytics?.suggestion}</p>
        </div>
      </div>
    </motion.div>
  );
}

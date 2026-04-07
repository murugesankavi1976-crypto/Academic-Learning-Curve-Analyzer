import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { pageTransition, pageVariants } from "../animations/pageVariants";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="flex min-h-screen items-center justify-center px-4"
    >
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
        <div className="bg-gradient-to-br from-brand-700 via-brand-600 to-cyan-600 p-8 text-white">
          <h1 className="text-3xl font-extrabold leading-tight">Academic Learning Curve Analyzer</h1>
          <p className="mt-3 text-sm text-blue-100">
            Track marks, attendance, and semester trends with beautiful visual analytics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <h2 className="text-2xl font-extrabold">Sign In</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Login to your ALCA workspace.</p>
          <div className="mt-5 space-y-3">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="Email"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={onChange}
              placeholder="Password"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="mt-5 w-full rounded-xl bg-brand-600 px-4 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </motion.button>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            New here?{" "}
            <Link to="/register" className="font-semibold text-brand-600 hover:underline">
              Create account
            </Link>
          </p>
        </form>
      </div>
    </motion.div>
  );
}

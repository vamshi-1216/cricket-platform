import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Shield, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { forgotPassword } from "../services/authService";
import { validateEmail } from "../utils/validators";

import GlowButton from "../components/auth/GlowButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const error = validateEmail(email.trim());
    setFieldError(error);
    if (error) return;

    setLoading(true);
    try {
      const response = await forgotPassword(email.trim());
      setMessage(response.data);
      setSubmitted(true);
    } catch (err) {
      setMessage(
        err.response?.data || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a12] px-4">
      {/* Ambient glow background */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md rounded-3xl border border-purple-500/20 bg-white/5 p-8 shadow-[0_0_60px_rgba(139,92,246,.15)] backdrop-blur-2xl"
      >
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-2 text-center text-2xl font-bold text-white"
        >
          RECOVER ACCESS
        </motion.h2>

        <p className="mb-6 text-center text-sm text-gray-400">
          Enter your Hunter email and we'll send a reset link.
        </p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1 }}
          className="mx-auto mb-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        />

        {message && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mb-6 rounded-xl border p-4 text-sm ${
              submitted
                ? "border-green-500/30 bg-green-500/10 text-green-300"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {message}
          </motion.div>
        )}

        {!submitted && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm tracking-wide text-gray-400">
                Hunter Email
              </label>

              <div className="group relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 transition group-focus-within:text-white"
                />

                <input
                  type="email"
                  autoComplete="email"
                  placeholder="hunter@vcricket.ai"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setFieldError("");
                  }}
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-purple-500/20
                    bg-white/5
                    py-4
                    pl-12
                    pr-5
                    text-white
                    backdrop-blur-xl
                    placeholder:text-gray-500
                    outline-none
                    transition-all
                    focus:border-cyan-400
                    focus:ring-2
                    focus:ring-cyan-500/30
                  "
                />

                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[0_0_35px_rgba(0,229,255,.35)] transition group-focus-within:opacity-100" />
              </div>

              {fieldError && (
                <p className="mt-2 text-xs text-red-400">{fieldError}</p>
              )}
            </div>

            <GlowButton type="submit" loading={loading} disabled={loading}>
              <span className="flex items-center justify-center gap-2">
                {loading ? "Sending..." : "Send Reset Link"}
                <ArrowRight size={18} />
              </span>
            </GlowButton>
          </form>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 border-t border-white/10 pt-6 text-center"
        >
          <Link
            to="/login"
            className="font-semibold text-purple-300 transition hover:text-cyan-300"
          >
            Back to Login
          </Link>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
            <Shield size={14} />
            <span>Protected by VCricket AI Security Protocol</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
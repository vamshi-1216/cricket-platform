import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Shield,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";

import { login } from "../../services/authService";
import {
  validateEmail,
  validatePassword,
} from "../../utils/validators";

import GlowButton from "./GlowButton";

import PhoneOtpLogin from "./PhoneOtpLogin";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});

  const validateForm = () => {
    const errors = {
      email: validateEmail(email.trim()),
      password: validatePassword(password),
    };

    setFieldErrors(errors);

    return !errors.email && !errors.password;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await login(
        email.trim(),
        password
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "fullName",
        response.data.fullName
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mb-8 text-center text-2xl font-bold text-white"
      >
        ENTER THE SYSTEM
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1 }}
        className="mx-auto mb-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
      />

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {error}
        </motion.div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* EMAIL */}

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

                setFieldErrors((prev) => ({
                  ...prev,
                  email: "",
                }));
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

          {fieldErrors.email && (
            <p className="mt-2 text-xs text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* PASSWORD */}

        <div>
          <label className="mb-2 block text-sm tracking-wide text-gray-400">
            System Password
          </label>

          <div className="group relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 transition group-focus-within:text-white"
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);

                setFieldErrors((prev) => ({
                  ...prev,
                  password: "",
                }));
              }}
              className="
                w-full
                rounded-2xl
                border
                border-purple-500/20
                bg-white/5
                py-4
                pl-12
                pr-14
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

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                rounded-full
                p-1
                text-cyan-300
                transition
                hover:bg-white/10
                hover:text-white
              "
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[0_0_35px_rgba(168,85,247,.35)] transition group-focus-within:opacity-100" />
          </div>

          {fieldErrors.password && (
            <p className="mt-2 text-xs text-red-400">
              {fieldErrors.password}
            </p>
          )}
        </div>

        {/* OPTIONS */}

        <div className="flex items-center justify-between text-sm">

          <div className="flex items-center gap-2 text-gray-400">

            <Shield
              size={16}
              className="text-cyan-400"
            />

            <span>Encrypted Access</span>

          </div>

          <Link
            to="/forgot-password"
            className="text-cyan-300 transition hover:text-white"
          >
            Forgot Password?
          </Link>

        </div>

        {/* LOGIN BUTTON */}

        <GlowButton
          type="submit"
          loading={loading}
          disabled={loading}
        >
          <span className="flex items-center justify-center gap-2">

            ENTER THE SYSTEM

            <ArrowRight size={18} />

          </span>

        </GlowButton>

      </form>

      {/* DIVIDER */}

      <div className="mt-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs uppercase tracking-widest text-gray-500">
          Or
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* GOOGLE OAUTH */}
      <a
        href={`${import.meta.env.VITE_API_URL}/oauth2/authorization/google`}
        className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-purple-500/20 bg-white/5 py-3 text-sm text-gray-300 backdrop-blur-xl transition hover:border-cyan-400 hover:text-white"
      >
        <FcGoogle size={20} />
        Continue with Google
      </a>

        {/* PHONE OTP LOGIN */}
      <div className="mt-4">
        <PhoneOtpLogin />
        </div>

      {/* FOOTER */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="
          mt-10
          border-t
          border-white/10
          pt-6
          text-center
        "
      >

        <p className="text-gray-400">

          New Hunter?

          <Link
            to="/register"
            className="
              ml-2
              font-semibold
              text-purple-300
              transition
              hover:text-cyan-300
            "
          >
            Create Account
          </Link>

        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">

          <Shield size={14} />

          <span>
            Protected by VCricket AI Security Protocol
          </span>

        </div>

      </motion.div>

    </>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";
import { motion } from "framer-motion";

import { register } from "../../services/authService";
import {
  validateEmail,
  validatePassword,
} from "../../utils/validators";

import GlowButton from "./GlowButton";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [fieldErrors, setFieldErrors] =
    useState({});

  const validateForm = () => {
    const errors = {
      fullName:
        fullName.trim().length < 3
          ? "Full name must contain at least 3 characters."
          : "",

      email: validateEmail(email.trim()),

      password: validatePassword(password),

      confirmPassword:
        password !== confirmPassword
          ? "Passwords do not match."
          : "",
    };

    setFieldErrors(errors);

    return Object.values(errors).every(
      (value) => value === ""
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          "Registration failed."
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
        CREATE HUNTER ACCOUNT
      </motion.h2>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1 }}
        className="mx-auto mb-8 h-[2px] rounded-full bg-gradient-to-r from-transparent via-purple-400 to-transparent"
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
        {/* FULL NAME */}

        <div>
          <label className="mb-2 block text-sm tracking-wide text-gray-400">
            Hunter Name
          </label>

          <div className="group relative">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
            />

            <input
              type="text"
              placeholder="Bandari Vamshi"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);

                setFieldErrors((prev) => ({
                  ...prev,
                  fullName: "",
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
                pr-4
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

            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-focus-within:opacity-100 shadow-[0_0_35px_rgba(0,229,255,.35)]" />

          </div>

          {fieldErrors.fullName && (
            <p className="mt-2 text-xs text-red-400">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* EMAIL */}

        <div>
          <label className="mb-2 block text-sm tracking-wide text-gray-400">
            Hunter Email
          </label>

          <div className="group relative">

            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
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
                pr-4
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

            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-focus-within:opacity-100 shadow-[0_0_35px_rgba(0,229,255,.35)]" />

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
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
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

            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-focus-within:opacity-100 shadow-[0_0_35px_rgba(168,85,247,.35)]" />

          </div>

          {fieldErrors.password && (
            <p className="mt-2 text-xs text-red-400">
              {fieldErrors.password}
            </p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}

        <div>
          <label className="mb-2 block text-sm tracking-wide text-gray-400">
            Confirm Password
          </label>

          <div className="group relative">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400"
            />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              autoComplete="new-password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);

                setFieldErrors((prev) => ({
                  ...prev,
                  confirmPassword: "",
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
                setShowConfirmPassword(
                  !showConfirmPassword
                )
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
              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-focus-within:opacity-100 shadow-[0_0_35px_rgba(168,85,247,.35)]" />

          </div>

          {fieldErrors.confirmPassword && (
            <p className="mt-2 text-xs text-red-400">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </div>

        {/* SECURITY */}

        <div className="flex items-center justify-between text-sm">

          <div className="flex items-center gap-2 text-gray-400">

            <UserPlus
              size={16}
              className="text-cyan-400"
            />

            <span>Hunter Registration</span>

          </div>

          <Link
            to="/login"
            className="text-cyan-300 transition hover:text-white"
          >
            Already Registered?
          </Link>

        </div>

        <GlowButton
          type="submit"
          loading={loading}
          disabled={loading}
        >
          <span className="flex items-center justify-center gap-2">

            CREATE ACCOUNT

            <UserPlus size={18} />

          </span>
        </GlowButton>

      </form>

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

          Already have an account?

          <Link
            to="/login"
            className="
              ml-2
              font-semibold
              text-purple-300
              transition
              hover:text-cyan-300
            "
          >
            Login
          </Link>

        </p>

        <div className="mt-6 text-xs text-gray-500">
          Join the VCricket AI ecosystem and unlock
          advanced cricket analytics.
        </div>

      </motion.div>

    </>
  );
}
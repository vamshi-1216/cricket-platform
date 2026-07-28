import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const navItems = [
  "Home",
  "Features",
  "Arena",
  "AI",
  "Leaderboard",
  "Community",
  "About",
  "Contact",
];

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl"
    >
      <div className="relative">

        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-purple-600/20 blur-2xl" />

        {/* Glass */}
        <div className="relative flex items-center justify-between rounded-full border border-purple-500/30 bg-white/5 backdrop-blur-2xl px-8 py-4 shadow-[0_0_60px_rgba(139,92,246,.25)]">

          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="rounded-full bg-purple-500/20 p-2">
              <Zap className="text-yellow-400" size={20} />
            </div>

            <h1 className="text-2xl font-bold text-white">
              V<span className="text-cyan-400">Cricket</span>
            </h1>
          </motion.div>

          {/* Menu */}
          <ul className="hidden lg:flex gap-8">
            {navItems.map((item) => (
              <motion.li
                key={item}
                whileHover={{
                  scale: 1.15,
                  color: "#00E5FF",
                  textShadow: "0 0 20px #00E5FF",
                }}
                className="cursor-pointer text-sm font-medium text-gray-300 transition"
              >
                {item}
              </motion.li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="flex items-center gap-4">

            <motion.button
              onClick={() => navigate("/login")}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(0,229,255,.5)",
              }}
              className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-6 py-2 text-sm text-cyan-300 backdrop-blur-xl"
            >
              LOGIN
            </motion.button>

            <motion.button
              onClick={() => navigate("/register")}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 35px rgba(139,92,246,.8)",
              }}
              className="relative overflow-hidden rounded-full border border-purple-400 bg-gradient-to-r from-purple-600 to-fuchsia-600 px-8 py-2 text-sm font-semibold text-white"
            >
              <span className="relative z-10">
                REGISTER
              </span>

              <div className="absolute inset-0 animate-pulse bg-white/10" />
            </motion.button>

          </div>

        </div>

      </div>
    </motion.nav>
  );
}
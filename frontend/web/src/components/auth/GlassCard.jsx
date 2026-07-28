import { motion } from "framer-motion";

export default function GlassCard({ children }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
        y: 40,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        relative
        w-full
        max-w-md
        overflow-hidden
        rounded-[32px]
        border
        border-purple-500/20
        bg-white/5
        backdrop-blur-2xl
        shadow-[0_0_80px_rgba(139,92,246,.25)]
      "
    >
      {/* Top glow */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70" />

      {/* Scan Line */}
      <motion.div
        animate={{
          y: [-400, 500],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: "linear",
        }}
        className="
          absolute
          left-0
          h-20
          w-full
          bg-gradient-to-b
          from-transparent
          via-cyan-400/15
          to-transparent
        "
      />

      {/* Corner Glow */}
      <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="absolute -right-20 -bottom-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative p-10">
        {children}
      </div>
    </motion.div>
  );
}
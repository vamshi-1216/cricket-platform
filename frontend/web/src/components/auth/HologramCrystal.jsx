import { motion } from "framer-motion";

export default function HologramCrystal() {
  return (
    <motion.div
      animate={{
        y: [0, -18, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 6,
      }}
      className="
      absolute
      -right-40
      top-1/2
      -translate-y-1/2
      hidden
      xl:block
      "
    >
      <div
        className="
        relative
        w-72
        h-72
        rotate-45
        rounded-3xl
        bg-gradient-to-br
        from-cyan-400/30
        via-purple-500/20
        to-transparent
        border
        border-cyan-300/20
        backdrop-blur-xl
        shadow-[0_0_120px_rgba(0,229,255,.25)]
      "
      />

      <div className="absolute inset-0 blur-3xl bg-cyan-500/20 rounded-full" />
    </motion.div>
  );
}
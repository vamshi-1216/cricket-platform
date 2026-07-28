import { motion } from "framer-motion";

export default function EnergyRing() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div
        className="
        w-[560px]
        h-[560px]
        rounded-full
        border
        border-cyan-400/10
        shadow-[0_0_60px_rgba(0,229,255,.15)]
      "
      />

      <div
        className="
        absolute
        w-[500px]
        h-[500px]
        rounded-full
        border
        border-purple-500/10
      "
      />
    </motion.div>
  );
}
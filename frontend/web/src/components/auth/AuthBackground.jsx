import { motion } from "framer-motion";

const particles = Array.from({ length: 80 });

export default function AuthBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10 bg-[#05070A]">

      {/* Gradient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(110,0,255,.18),transparent_40%),radial-gradient(circle_at_80%_40%,rgba(0,229,255,.12),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(139,92,246,.18),transparent_35%)]" />

      {/* Purple Fog */}
      <motion.div
        animate={{
          x: [0, 120, -60, 0],
          y: [0, -40, 70, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -left-52 -top-52 w-[900px] h-[900px] rounded-full bg-purple-700/20 blur-[180px]"
      />

      {/* Cyan Fog */}
      <motion.div
        animate={{
          x: [0, -80, 100, 0],
          y: [0, 80, -60, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -right-52 bottom-0 w-[900px] h-[900px] rounded-full bg-cyan-500/15 blur-[180px]"
      />

      {/* Grid */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Stars */}
      {particles.map((_, i) => (
        <motion.span
          key={i}
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random(),
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + Math.random() * 5,
          }}
          className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
        />
      ))}

      {/* Bottom Glow */}
      <div className="absolute bottom-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-purple-500/20 blur-[140px]" />

    </div>
  );
}
import { motion } from "framer-motion";

const particles = Array.from({ length: 60 });

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#05070A]">

      {/* Gradient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(110,0,255,.22),transparent_40%),radial-gradient(circle_at_80%_40%,rgba(0,229,255,.12),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(139,92,246,.15),transparent_35%)]" />

      {/* Purple Fog */}
      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -50, 40, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[900px] h-[900px] rounded-full bg-purple-700/20 blur-[180px] left-[-250px] top-[-200px]"
      />

      {/* Blue Fog */}
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 60, -30, 0],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[800px] h-[800px] rounded-full bg-cyan-500/15 blur-[180px] right-[-200px] bottom-[-200px]"
      />

      {/* Stars */}
      {particles.map((_, i) => (
        <motion.span
          key={i}
          initial={{
            opacity: Math.random(),
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 4,
            repeat: Infinity,
          }}
          className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
        />
      ))}

      {/* Bottom Glow */}
      <div className="absolute bottom-[-250px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-purple-600/20 blur-[150px]" />

    </div>
  );
}
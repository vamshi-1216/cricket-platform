import { motion } from "framer-motion";

import AuthBackground from "./AuthBackground";
import MouseGlow from "./MouseGlow";
import FloatingParticles from "./FloatingParticles";

export default function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">

      {/* Background */}
      <AuthBackground />
      <MouseGlow />
      <FloatingParticles />

      {/* Left Aura */}
      <div className="absolute -left-60 top-0 h-[700px] w-[700px] rounded-full bg-purple-600/15 blur-[200px]" />

      {/* Right Aura */}
      <div className="absolute -right-60 bottom-0 h-[700px] w-[700px] rounded-full bg-cyan-500/15 blur-[200px]" />

      {/* Rotating Energy Ring */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 35,
          ease: "linear",
        }}
        className="
          absolute
          h-[650px]
          w-[650px]
          rounded-full
          border
          border-cyan-500/10
        "
      />

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 55,
          ease: "linear",
        }}
        className="
          absolute
          h-[520px]
          w-[520px]
          rounded-full
          border
          border-purple-500/10
        "
      />

      {/* Floating Purple Orb */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="
          absolute
          -left-24
          bottom-24
          h-64
          w-64
          rounded-full
          bg-purple-500/10
          blur-[120px]
        "
      />

      {/* Floating Cyan Orb */}
      <motion.div
        animate={{
          y: [0, 25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="
          absolute
          -right-24
          top-24
          h-72
          w-72
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />

      {/* Top Glow */}
      <div className="absolute top-0 h-48 w-full bg-gradient-to-b from-cyan-500/5 to-transparent" />

      {/* Bottom Glow */}
      <div className="absolute bottom-0 h-56 w-full bg-gradient-to-t from-purple-500/5 to-transparent" />

      {/* Card Container */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.94,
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
        className="relative z-20 w-full max-w-md"
      >
        {children}
      </motion.div>
    </div>
  );
}
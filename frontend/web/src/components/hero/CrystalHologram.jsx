import { motion } from "framer-motion";

export default function CrystalHologram() {
  return (
    <div className="relative flex items-center justify-center w-[560px] h-[560px]">

      {/* Outer Glow */}
      <div className="absolute w-[520px] h-[520px] rounded-full bg-purple-500/10 blur-[120px]" />

      {/* Rotating Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "linear",
        }}
        className="absolute w-[470px] h-[470px] rounded-full border border-cyan-400/20"
      />

      {/* Second Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          repeat: Infinity,
          duration: 24,
          ease: "linear",
        }}
        className="absolute w-[390px] h-[390px] rounded-full border border-purple-400/30"
      />

      {/* Crystal */}
      <motion.div
        animate={{
          y: [0, -18, 0],
          rotateY: [0, 360],
        }}
        transition={{
          y: {
            repeat: Infinity,
            duration: 4,
          },
          rotateY: {
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          },
        }}
        className="relative"
      >
        <div
          className="
          w-72
          h-72
          rotate-45
          rounded-3xl
          border
          border-cyan-300/50
          bg-gradient-to-br
          from-cyan-400/20
          via-purple-500/20
          to-transparent
          backdrop-blur-xl
          shadow-[0_0_80px_rgba(0,229,255,.35)]
        "
        />
      </motion.div>

      {/* Stadium Placeholder */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
        className="absolute w-48 h-48 rounded-full bg-gradient-to-b from-green-700 to-green-900 border border-cyan-300/20 flex items-center justify-center"
      >
        <span className="text-xs text-white tracking-widest">
          CRICKET ARENA
        </span>
      </motion.div>

      {/* Bottom Energy Platform */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-14 w-80 h-10 rounded-full border border-purple-500/30 bg-purple-500/10 blur-sm"
      />

      {/* Vertical Beam */}
      <div className="absolute w-2 h-64 bg-gradient-to-b from-cyan-300 to-transparent blur-sm" />
    </div>
  );
}
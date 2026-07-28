import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function FloatingLogo() {
  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 3,
      }}
      className="text-center mb-8"
    >
      <div className="inline-flex items-center gap-4">

        <div className="p-3 rounded-full bg-purple-500/20 border border-purple-400/30">

          <Zap className="text-yellow-400" />

        </div>

        <h1 className="text-4xl font-black">

          <span className="text-white">
            V
          </span>

          <span className="text-cyan-400">
            Cricket
          </span>

        </h1>

      </div>

      <p className="mt-4 tracking-[6px] text-xs text-purple-300">
        AI CRICKET SYSTEM
      </p>

    </motion.div>
  );
}
import { motion } from "framer-motion";

const stats = [
  { value: "12M+", label: "Matches", x: -220, y: -150 },
  { value: "98%", label: "AI Accuracy", x: -230, y: 90 },
  { value: "500K+", label: "Players", x: 220, y: -130 },
  { value: "2M+", label: "Predictions", x: 220, y: 120 },
];

export default function FloatingStats() {
  return (
    <>
      {stats.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + index,
          }}
          style={{
            left: `calc(50% + ${item.x}px)`,
            top: `calc(50% + ${item.y}px)`,
          }}
          className="
            absolute
            w-36
            rounded-2xl
            border
            border-purple-500/30
            bg-white/5
            backdrop-blur-xl
            p-4
            text-center
            shadow-[0_0_35px_rgba(139,92,246,.3)]
          "
        >
          <h3 className="text-3xl font-bold text-cyan-300">
            {item.value}
          </h3>

          <p className="mt-2 text-xs uppercase tracking-widest text-gray-400">
            {item.label}
          </p>
        </motion.div>
      ))}
    </>
  );
}
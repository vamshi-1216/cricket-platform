import { motion } from "framer-motion";

export default function GlowButton({
  loading,
  children,
  ...props
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.97,
      }}
      className="
      group
      relative
      overflow-hidden
      w-full
      rounded-2xl
      py-4
      font-bold
      text-white
      bg-gradient-to-r
      from-purple-600
      via-fuchsia-500
      to-cyan-500
      shadow-[0_0_35px_rgba(139,92,246,.5)]
      "
      {...props}
    >
      {/* Shine */}

      <span
        className="
        absolute
        top-0
        left-[-120%]
        h-full
        w-1/2
        skew-x-12
        bg-white/20
        transition-all
        duration-1000
        group-hover:left-[140%]
        "
      />

      <span className="relative z-10">
        {loading ? "Authenticating..." : children}
      </span>
    </motion.button>
  );
}
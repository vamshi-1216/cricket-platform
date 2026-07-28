import { motion } from "framer-motion";

const particles = Array.from({ length: 30 });

export default function FloatingParticles() {
  return (
    <>
      {particles.map((_, index) => (
        <motion.div
          key={index}
          initial={{
            x: Math.random() * 400 - 200,
            y: Math.random() * 500 - 250,
            opacity: Math.random(),
          }}
          animate={{
            y: [
              Math.random() * 80,
              -Math.random() * 120,
              Math.random() * 60,
            ],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + Math.random() * 6,
          }}
          className="
            absolute
            left-1/2
            top-1/2
            w-1.5
            h-1.5
            rounded-full
            bg-cyan-300
            shadow-[0_0_10px_#00E5FF]
          "
        />
      ))}
    </>
  );
}
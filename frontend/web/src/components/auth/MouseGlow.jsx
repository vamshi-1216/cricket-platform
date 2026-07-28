import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MouseGlow() {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const x = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
  });

  const handleMove = (e) => {
    mouseX.set(e.clientX - 180);
    mouseY.set(e.clientY - 180);
  };

  return (
    <div
      onMouseMove={handleMove}
      className="fixed inset-0 pointer-events-none z-0"
    >
      <motion.div
        style={{
          x,
          y,
        }}
        className="
          absolute
          w-[360px]
          h-[360px]
          rounded-full
          bg-purple-500/20
          blur-[120px]
        "
      />
    </div>
  );
}
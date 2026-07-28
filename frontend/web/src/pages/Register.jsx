import { motion } from "framer-motion";

import AuthLayout from "../components/auth/AuthLayout";
import GlassCard from "../components/auth/GlassCard";
import FloatingLogo from "../components/auth/FloatingLogo";
import RegisterForm from "../components/auth/RegisterForm";

export default function Register() {
  return (
    <AuthLayout>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
      >
        <GlassCard>

          <FloatingLogo />

          <RegisterForm />

        </GlassCard>
      </motion.div>
    </AuthLayout>
  );
}
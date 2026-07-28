import GlassCard from "../components/auth/GlassCard";
import FloatingLogo from "../components/auth/FloatingLogo";
import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

export default function Login() {
  return (
    <AuthLayout>
      <GlassCard>
        <FloatingLogo />

        <LoginForm />
      </GlassCard>
    </AuthLayout>
  );
}
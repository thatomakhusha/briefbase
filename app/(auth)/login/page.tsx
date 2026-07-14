import LoginForm from "@/components/auth/LoginForm";
import LoginRight from "@/components/auth/LoginRight";

export default function LoginPage() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <LoginForm />
      <LoginRight />
    </main>
  );
}
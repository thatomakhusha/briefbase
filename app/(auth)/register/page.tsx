import SignupStep1Form from "@/components/auth/SignupStep1Form";
import SignupRight from "@/components/auth/SignupRight";

export default function RegisterPage() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <SignupStep1Form />
      <SignupRight />
    </main>
  );
}
import SignupStep2Form from "@/components/auth/SignupStep2Form";
import SignupRight from "@/components/auth/SignupRight";

export default function RegisterDetailsPage() {
  return (
    <main className="min-h-screen grid lg:grid-cols-2">
      <SignupStep2Form />
      <SignupRight />
    </main>
  );
}
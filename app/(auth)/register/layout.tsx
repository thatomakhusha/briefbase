import { SignupProvider } from "@/context/SignupContext";

export default function RegisterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SignupProvider>
            {children}
        </SignupProvider>
    );
}
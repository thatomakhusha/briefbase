"use client";

import { createContext, useContext, useState } from "react";

type SignupContextType = {
    fullName: string;
    setFullName: React.Dispatch<React.SetStateAction<string>>;
    email: string;
    setEmail: React.Dispatch<React.SetStateAction<string>>;
    password: string;
    setPassword: React.Dispatch<React.SetStateAction<string>>;
    university: string;
    setUniversity: React.Dispatch<React.SetStateAction<string>>;
    acceptedTerms: boolean;
    setAcceptedTerms: React.Dispatch<React.SetStateAction<boolean>>;
    acceptedPrivacyPolicy: boolean;
    setAcceptedPrivacyPolicy: React.Dispatch<React.SetStateAction<boolean>>;
};

const SignupContext = createContext<SignupContextType | null>(null);

export function SignupProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [university, setUniversity] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedPrivacyPolicy, setAcceptedPrivacyPolicy] = useState(false);

    return (
        <SignupContext.Provider
            value={{
                fullName,
                setFullName,
                email,
                setEmail,
                password,
                setPassword,
                university,
                setUniversity,
                acceptedTerms,
                setAcceptedTerms,
                acceptedPrivacyPolicy,
                setAcceptedPrivacyPolicy,
            }}
        >
            {children}
        </SignupContext.Provider>
    );
}

export function useSignup() {
    const context = useContext(SignupContext);

    if (!context) {
        throw new Error("useSignup must be used inside SignupProvider");
    }

    return context;
}
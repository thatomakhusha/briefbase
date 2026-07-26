"use client"

import { useState } from "react";

import { useSignup } from "@/context/SignupContext";
import { signUp } from "@/actions/auth";

import SignupProgress from "./SignupProgress";

import { institutions } from "@/data/institutions";
import Link from "next/link";
import {
  GraduationCap,
  EyeOff, 
  Lock,
  Eye,
  ChevronDown,
  ArrowLeft,
  Scale
} from "lucide-react";

const SignupStep2Form = () => {
    const {
        fullName,
        email,
        university,
        setUniversity,
        password,
        setPassword,
        acceptedTerms,
        setAcceptedTerms,
        acceptedPrivacyPolicy,
        setAcceptedPrivacyPolicy,
    } = useSignup();
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const passwordsMatch =
        password.length > 0 &&
        password === confirmPassword;

    const canCreateAccount =
        university !== "" &&
        passwordsMatch &&
        acceptedTerms &&
        acceptedPrivacyPolicy;

    const handleCreateAccount = async () => {
        const result = await signUp(
            email,
            password,
            fullName,
            university
        );

        if (result.error) {
            console.error(result.error);
            return;
        }

        const user = result.data.user;

        if (!user) {
            console.error("User was not created.");
            return;
        }

        console.log("User and profile created successfully.");
    };
    return ( 
        
        <section className="flex items-center justify-center bg-white px-8 py-12">
            <div className="w-full max-w-md">
                <Link href="/" aria-label="Verdict Home" className="flex items-center gap-3 mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
                        <Scale className="h-7 w-6 text-white"/>
                    </div>
                    <span className="font-logo text-[1.7rem] leading-none font-bold">
                        Verdict
                    </span>
                </Link>
                <SignupProgress step={2} />
                <p className="section-text">Almost there</p>
                <p className="text-body">Just a few more detauls</p>
                

                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-[0.9rem] font-sm">
                            University
                        </label>
                        <div className="flex items-center border border-border rounded-full px-4 h-10 mb-4 bg-[#F8F8F8] transition-colors duration-200 hover:border-primary hover:bg-white focus-within:border-primary">
                            <GraduationCap size={15} className="text-text-secondary"/>

                            <select
                                value={university}
                                onChange={(e) => setUniversity(e.target.value)}
                                className="flex-1 bg-transparent outline-none px-3 appearance-none text-[0.95rem]"
                            >
                                <option value="" disabled hidden>
                                    Select your institution
                                </option>

                                <optgroup label="Public Universities">
                                    {institutions.universities.map((institution) => (
                                    <option key={institution} value={institution}>
                                        {institution}
                                    </option>
                                    ))}
                                </optgroup>

                                <optgroup label="Private Institutions">
                                    {institutions.private.map((institution) => (
                                    <option key={institution} value={institution}>
                                        {institution}
                                    </option>
                                    ))}
                                </optgroup>

                                <optgroup label="TVET Colleges">
                                    {institutions.tvet.map((institution) => (
                                    <option key={institution} value={institution}>
                                        {institution}
                                    </option>
                                    ))}
                                </optgroup>
                            </select>
                            <ChevronDown
                                size={18}
                                className="text-text-secondary"
                            />
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-[0.9rem] font-sm">
                            Password
                        </label>
                        <div className="flex items-center border border-border rounded-full px-4 h-10 mb-4 bg-[#F8F8F8] transition-colors duration-200 hover:border-primary hover:bg-white focus-within:border-primary">
                            <Lock size={18} className="text-text-secondary" />

                            <input 
                                type={showPassword ? "text" : "password"}
                                className="flex-1 px-3 text-[0.9rem] outline-none bg-transparent"
                                placeholder="Min. 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff size={18} className="text-text-secondary" />
                                ) : (
                                    <Eye size={18} className="text-text-secondary" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
                {password.length > 0 && password.length < 8 && (
                    <p className="mt-2 text-sm text-red-500">
                        Password must contain at least 8 characters.
                    </p>
                )}
                {/* Confirm Password */}
                <div className="mb-8">
                    <label className="block mb-2 text-[0.95rem]">
                        Confirm password
                    </label>

                    <div className="flex items-center border border-border rounded-full h-14 px-4 bg-[#F8F8F8] hover:border-primary focus-within:border-primary transition">
                    <Lock size={18} className="text-text-secondary" />

                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Repeat your password"
                        className="flex-1 bg-transparent outline-none px-3 text-[0.95rem]"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        {showConfirmPassword ? (
                            <EyeOff size={18} className="text-text-secondary" />
                        ) : (
                            <Eye size={18} className="text-text-secondary" />
                        )}
                    </button>
                    </div>
                </div>
                {confirmPassword.length > 0 && !passwordsMatch && (
                    <p className="mt-2 text-sm text-red-500">
                        Passwords do not match.
                    </p>
                )}

                <label className="flex items-start gap-3 mb-10">
                    <input
                        type="checkbox"
                        className="mt-1 accent-primary"
                        checked={acceptedTerms}
                        onChange={(e) => {
                            const accepted = e.target.checked;

                            setAcceptedTerms(accepted);
                            setAcceptedPrivacyPolicy(accepted);
                        }}
                    />

                    <span className="text-[0.95rem] leading-7">
                        I agree to the{" "}
                        <Link
                            href="/terms"
                            className="text-primary hover:underline"
                        >
                            Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                            href="/privacy"
                            className="text-primary hover:underline"
                        >
                            Privacy Policy
                        </Link>
                    </span>
                </label>
                <div className="flex gap-4">
                    <Link
                        href="/register"
                        className="h-14 px-8 rounded-full border border-border flex items-center justify-center gap-2 hover:bg-gray-50 transition"
                    >
                    <ArrowLeft size={18} />
                    Back
                    </Link>

                    <button
                        onClick={handleCreateAccount}
                        disabled={!canCreateAccount}
                        className={`flex-1 h-14 rounded-full font-semibold transition ${
                            canCreateAccount
                                ? "bg-primary text-white hover:opacity-90"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                    >
                        Create account
                    </button>
                </div>
                <p className="text-center mt-8 text-body">
                    Already have an account? {" "}
                    <Link
                        href="/login"
                        className="text-primary font-semibold"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </section>
        
     );
}
 
export default SignupStep2Form;
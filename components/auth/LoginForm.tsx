"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, getProfile } from "@/actions/auth";

import { Mail, Lock, Eye, EyeOff, Scale } from "lucide-react";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const handleSignIn = async () => {
        const result = await signIn(email, password);

        if (result.error) {
            console.error(result.error);
            return;
        }

        const user = result.data.user;

        if (!user) {
            console.error("User was not found.");
            return;
        }

        const { data: profile, error: profileError } = await getProfile(user.id);

        if (profileError) {
            console.error(profileError);
            return;
        }

        console.log("Signed in successfully:", user);
        console.log("User profile:", profile);
        console.log("User role:", profile.role);
        if (profile.role === "student") {
            router.push("/dashboard");
        } else if (profile.role === "admin") {
            router.push("/admin");
        } else if (profile.role === "attorney") {
            router.push("/attorney");
        } else if (profile.role === "developer") {
            router.push("/developer");
        }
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
                <p className="section-text">Welcome back</p>
                <p className="text-body">Sign in to access case library.</p>
                <button 
                    className="w-full flex items-center justify-center gap-3 border! border-border! rounded-xl py-2.5 text-sm font-medium text-text hover:bg-[#F8F8F8] transition-colors mt-7 mb-6">
                    <svg width="18" height="18" viewBox="0 0 18 18"><path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/><path d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/><path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/></svg>
                    Continue with Google
                </button>
                <div className="flex items-center gap-4 mt-5 mb-5">
                    <div className="flex-1 h-px bg-border"/>
                    <span className="text-text-secondary text-sm">
                        or continue with email
                    </span>
                    <div className="flex-1 h-px bg-border"/>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block mb-2 text-[0.9rem] font-sm">
                            Email address
                        </label>
                        <div className="flex items-center border border-border rounded-full px-4 h-10 mb-4 bg-[#F8F8F8] transition-colors duration-200 hover:border-primary hover:bg-white focus-within:border-primary">
                            <Mail size={15} className="text-text-secondary"/>

                            <input 
                                type="email"
                                className="flex-1 px-3 text-[0.9rem] outline-none bg-transparent"
                                placeholder="you@gmail.ac.za"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block mb-2 text-[0.9rem] font-sm">
                        Password
                    </label>

                    <div className="flex items-center border border-border rounded-full px-4 h-10 bg-[#F8F8F8] transition-colors duration-200 hover:border-primary hover:bg-white focus-within:border-primary">
                        <Lock size={15} className="text-text-secondary" />

                        <input
                            type={showPassword ? "text" : "password"}
                            className="flex-1 px-3 text-[0.9rem] outline-none bg-transparent"
                            placeholder="Enter your password"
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

                <div className="flex justify-between items-center mt-6 mb-8">
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="mt-1 accent-primary"
                        />

                        <span className="text-[0.9rem] text-text-secondary">Remember me</span>
                    </label>

                    <Link
                        href="/forgot-password"
                        className="text-primary font-sm text-[0.9rem] hover:underline! underline-offset-4 transition"
                    >
                        Forgot password?
                    </Link>
                </div>

                <button 
                    onClick={handleSignIn}
                    className="w-full h-14 rounded-full bg-primary text-white font-semibold hover:opacity-90 transition"
                >
                    Sign In
                </button>

                <p className="text-center mt-8 text-body">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="text-primary font-semibold"
                    >
                        Sign up free
                    </Link>
                </p>
            </div>
        </section>
        
     );
}
 
export default LoginForm;
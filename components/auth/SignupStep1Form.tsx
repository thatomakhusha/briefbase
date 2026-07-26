"use client"

import { useState } from "react";
import { useSignup } from "@/context/SignupContext";
import SignupProgress from "./SignupProgress";
import Link from "next/link";
import { Mail, User, Scale, ArrowRight } from "lucide-react";

const SignupStep1Form = () => {
    const { fullName, setFullName, email, setEmail } = useSignup();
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
                <SignupProgress step={1} />
                <p className="section-text">Create your account</p>
                <p className="text-body">Join other South African students</p>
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
                            Full name
                        </label>
                        <div className="flex items-center border border-border rounded-full px-4 h-10 mb-4 bg-[#F8F8F8] transition-colors duration-200 hover:border-primary hover:bg-white focus-within:border-primary">
                            <User size={15} className="text-text-secondary"/>

                            <input 
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="flex-1 px-3 text-[0.9rem] outline-none bg-transparent"
                                placeholder="Thato Makhusha"
                            />
                        </div>
                    </div>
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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-1 px-3 text-[0.9rem] outline-none bg-transparent"
                                placeholder="thato.makhusha@gmail.com"
                            />
                        </div>
                    </div>
                </div>

                 <Link
                    href="/register/details"
                    className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-white font-semibold hover:opacity-90 transition"
                >
                    Continue
                    <ArrowRight size={18} />
                </Link>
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
 
export default SignupStep1Form;
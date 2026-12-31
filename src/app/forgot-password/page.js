"use client";

import { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { CheckCircle2, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { updateProfile } from "@/store/slices/authSlice";

export default function ForgotPasswordPage() {
    const dispatch = useDispatch();
    const { users } = useSelector((state) => state.auth);

    const [step, setStep] = useState(1); // 1=email, 2=otp, 3=reset, 4=done
    const [email, setEmail] = useState("");
    const [targetUser, setTargetUser] = useState(null);
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpInput, setOtpInput] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [error, setError] = useState("");

    const handleSendOtp = (e) => {
        e.preventDefault();
        setError("");
        const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
        if (!user) {
            setError("No account found with that email address.");
            return;
        }
        const otp = String(Math.floor(100000 + Math.random() * 900000));
        setTargetUser(user);
        setGeneratedOtp(otp);
        setStep(2);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setError("");
        if (otpInput.trim() !== generatedOtp) {
            setError("Invalid OTP. Please check the demo code shown above.");
            return;
        }
        setStep(3);
    };

    const handleReset = (e) => {
        e.preventDefault();
        setError("");
        if (newPassword.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        dispatch(updateProfile({ id: targetUser.id, updates: { password: newPassword } }));
        setStep(4);
    };

    return (
        <div className="mx-auto max-w-md px-4 py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                        {step === 1 && <Mail className="h-6 w-6" />}
                        {step === 2 && <ShieldCheck className="h-6 w-6" />}
                        {step === 3 && <KeyRound className="h-6 w-6" />}
                        {step === 4 && <CheckCircle2 className="h-6 w-6 text-emerald-600" />}
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
                        {step === 1 && "Forgot Password"}
                        {step === 2 && "Verify OTP"}
                        {step === 3 && "Set New Password"}
                        {step === 4 && "Password Updated"}
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        {step === 1 && "Enter your registered email to generate an OTP."}
                        {step === 2 && `Enter the 6-digit code sent to ${email}.`}
                        {step === 3 && "Choose a strong new password for your account."}
                        {step === 4 && "You can now log in with your new password."}
                    </p>
                </div>

                {error && (
                    <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                        {error}
                    </div>
                )}

                {step === 1 && (
                    <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="student@nuvora.dev"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="h-11 w-full rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                        >
                            Generate OTP
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
                        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-center text-xs text-amber-800">
                            Demo OTP (later sent by Node.js email service):{" "}
                            <strong className="font-mono text-sm tracking-widest">{generatedOtp}</strong>
                        </div>
                        <input
                            type="text"
                            maxLength={6}
                            required
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                            placeholder="Enter 6-digit OTP"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center font-mono text-lg tracking-widest focus:border-brand focus:bg-white focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="h-11 w-full rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                        >
                            Verify Code
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={handleReset} className="mt-6 space-y-4">
                        <input
                            type="password"
                            required
                            minLength={6}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="New password (min 6 chars)"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="h-11 w-full rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                        >
                            Reset Password
                        </button>
                    </form>
                )}

                {step === 4 && (
                    <Link
                        href="/login"
                        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover"
                    >
                        Back to Login
                    </Link>
                )}

                {step < 4 && (
                    <p className="mt-6 text-center text-sm text-slate-600">
                        <Link href="/login" className="font-bold text-brand hover:underline">
                            Back to Login
                        </Link>
                    </p>
                )}
            </div>
        </div>
    );
}
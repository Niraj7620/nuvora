"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { GraduationCap, LogIn } from "lucide-react";
import { loginSuccess } from "@/store/slices/authSlice";

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const next = searchParams.get("next") || "/";
    const dispatch = useDispatch();

    const { users } = useSelector((state) => state.auth);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail || !password) {
            setError("Please enter both email and password.");
            return;
        }

        const found = users.find(
            (u) => u.email.toLowerCase() === cleanEmail && u.password === password
        );
        if (!found) {
            setError("Invalid email or password.");
            return;
        }

        dispatch(loginSuccess(found));
        router.push(next !== "/" ? next : found.role === "admin" ? "/admin" : "/enrollments");
    };

    const handleDemo = (user) => {
        dispatch(loginSuccess(user));
        router.push(next !== "/" ? next : user.role === "admin" ? "/admin" : "/enrollments");
    };

    return (
        <div className="mx-auto max-w-md px-4 py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-col items-center text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                        <GraduationCap className="h-6 w-6" />
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Welcome back</h1>
                    <p className="mt-1 text-sm text-slate-500">Log in to your Nuvora account</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                    {error && (
                        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                Password
                            </label>
                            <Link href="/forgot-password" className="text-xs font-semibold text-brand hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                    >
                        <LogIn className="h-4 w-4" />
                        Log in
                    </button>
                </form>

                {/* Demo Accounts */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                        Quick Demo Login
                    </p>
                    <div className="mt-3 space-y-2">
                        {users.slice(0, 3).map((user) => (
                            <button
                                key={user.id}
                                type="button"
                                onClick={() => handleDemo(user)}
                                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs font-semibold text-slate-800 transition-colors hover:border-brand/40 hover:bg-brand/5 cursor-pointer"
                            >
                                <span>
                                    {user.name} <span className="uppercase text-[10px] text-brand">({user.role})</span>
                                </span>
                                <span className="font-mono text-[11px] text-slate-400">{user.email}</span>
                            </button>
                        ))}
                    </div>
                    <p className="mt-2.5 text-center text-[11px] text-slate-400">
                        Demo password: <code className="font-bold text-slate-600">password123</code>
                    </p>
                </div>

                <p className="mt-6 text-center text-sm text-slate-600">
                    Don&apos;t have an account?{" "}
                    <Link href="/signup" className="font-bold text-brand hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="py-20 text-center text-sm text-slate-500">Loading...</div>}>
            <LoginContent />
        </Suspense>
    );
}
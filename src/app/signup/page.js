"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { BookOpen, GraduationCap, Presentation } from "lucide-react";
import { registerUser } from "@/store/slices/authSlice";

export default function SignupPage() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { users } = useSelector((state) => state.auth);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "student",
    });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const next = {};
        if (form.name.trim().length < 2) next.name = "Name must be at least 2 characters.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            next.email = "Enter a valid email address.";
        } else if (users.some((u) => u.email.toLowerCase() === form.email.trim().toLowerCase())) {
            next.email = "An account with this email already exists.";
        }
        if (form.password.length < 6) next.password = "Password must be at least 6 characters.";
        if (form.password !== form.confirmPassword) {
            next.confirmPassword = "Passwords do not match.";
        }
        return next;
    };

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        dispatch(
            registerUser({
                id: `u-${Date.now()}`,
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                password: form.password,
                role: form.role,
                phone: "",
                bio: "",
                status: "active",
                createdAt: new Date().toISOString().slice(0, 10),
            })
        );
        router.push(form.role === "instructor" ? "/admin" : "/courses");
    };

    return (
        <div className="mx-auto max-w-md px-4 py-14">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-col items-center text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                        <GraduationCap className="h-6 w-6" />
                    </span>
                    <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Create your account</h1>
                    <p className="mt-1 text-sm text-slate-500">Join Nuvora as a student or instructor</p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                    <div className="grid grid-cols-2 gap-2.5">
                        <button
                            type="button"
                            onClick={() => handleChange("role", "student")}
                            className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-bold cursor-pointer ${form.role === "student"
                                    ? "border-brand bg-brand/5 text-brand"
                                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                                }`}
                        >
                            <BookOpen className="h-5 w-5" />
                            Student
                        </button>
                        <button
                            type="button"
                            onClick={() => handleChange("role", "instructor")}
                            className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-bold cursor-pointer ${form.role === "instructor"
                                    ? "border-brand bg-brand/5 text-brand"
                                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                                }`}
                        >
                            <Presentation className="h-5 w-5" />
                            Instructor
                        </button>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Niraj Parmar"
                            className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.name ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                }`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="you@example.com"
                            className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.email ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                }`}
                        />
                        {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Password
                        </label>
                        <input
                            type="password"
                            value={form.password}
                            onChange={(e) => handleChange("password", e.target.value)}
                            placeholder="Min 6 characters"
                            className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.password ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                }`}
                        />
                        {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={form.confirmPassword}
                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
                            placeholder="Repeat password"
                            className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.confirmPassword ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                }`}
                        />
                        {errors.confirmPassword && (
                            <p className="mt-1 text-xs text-rose-600">{errors.confirmPassword}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="h-11 w-full rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                    >
                        Create Account
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600">
                    Already have an account?{" "}
                    <Link href="/login" className="font-bold text-brand hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
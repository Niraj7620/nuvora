"use client";

import { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { BookOpen, CheckCircle2, CreditCard, Save, User } from "lucide-react";
import { updateProfile } from "@/store/slices/authSlice";
import { getInitials } from "@/data/mockData";

export default function ProfilePage() {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.auth);
    const { enrollments, payments } = useSelector((state) => state.learning);

    const [form, setForm] = useState({
        name: currentUser?.name || "",
        phone: currentUser?.phone || "",
        bio: currentUser?.bio || "",
    });
    const [saved, setSaved] = useState(false);

    if (!currentUser) {
        return (
            <div className="mx-auto max-w-lg px-4 py-20 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <User className="h-7 w-7" />
                </span>
                <h1 className="mt-5 text-2xl font-extrabold text-slate-900">Your Profile</h1>
                <p className="mt-2 text-sm text-slate-600">Log in to manage your account details.</p>
                <Link
                    href="/login?next=/profile"
                    className="mt-6 inline-flex rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                >
                    Log in
                </Link>
            </div>
        );
    }

    const myEnrollments = enrollments.filter((e) => e.userId === currentUser.id);
    const myPayments = payments.filter((p) => p.userId === currentUser.id);

    const handleSave = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;
        dispatch(
            updateProfile({
                id: currentUser.id,
                updates: {
                    name: form.name.trim(),
                    phone: form.phone.trim(),
                    bio: form.bio.trim(),
                },
            })
        );
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">My Profile</h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Account Card */}
                <aside className="space-y-4 lg:col-span-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-brand text-2xl font-extrabold text-white">
                            {getInitials(currentUser.name)}
                        </span>
                        <h2 className="mt-4 text-lg font-extrabold text-slate-900">{currentUser.name}</h2>
                        <p className="text-sm text-slate-500">{currentUser.email}</p>
                        <span className="mt-3 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                            {currentUser.role}
                        </span>
                        <p className="mt-3 text-xs text-slate-400">Member since {currentUser.createdAt}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Link
                            href="/enrollments"
                            className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm hover:border-brand/40"
                        >
                            <BookOpen className="mx-auto h-5 w-5 text-brand" />
                            <p className="mt-2 text-2xl font-extrabold text-slate-900">{myEnrollments.length}</p>
                            <p className="text-xs text-slate-500">Enrollments</p>
                        </Link>
                        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                            <CreditCard className="mx-auto h-5 w-5 text-emerald-600" />
                            <p className="mt-2 text-2xl font-extrabold text-slate-900">{myPayments.length}</p>
                            <p className="text-xs text-slate-500">Payments</p>
                        </div>
                    </div>
                </aside>

                {/* Edit Form */}
                <form
                    onSubmit={handleSave}
                    className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8"
                >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-bold text-slate-900">Account Details</h2>
                        {saved && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                                <CheckCircle2 className="h-4 w-4" /> Saved!
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                Full Name
                            </label>
                            <input
                                type="text"
                                required
                                value={form.name}
                                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                Phone Number
                            </label>
                            <input
                                type="text"
                                value={form.phone}
                                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                                placeholder="+91 98765 43210"
                                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Email (read-only)
                        </label>
                        <input
                            type="email"
                            disabled
                            value={currentUser.email}
                            className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Bio
                        </label>
                        <textarea
                            rows={4}
                            value={form.bio}
                            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                            placeholder="Tell instructors and peers a bit about yourself..."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                    >
                        <Save className="h-4 w-4" />
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
}
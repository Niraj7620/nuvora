"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Send } from "lucide-react";

export default function ContactPage() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const next = {};
        if (!form.name.trim()) next.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            next.email = "Please enter a valid email address.";
        }
        if (!form.subject.trim()) next.subject = "Please add a subject.";
        if (form.message.trim().length < 10) {
            next.message = "Message must be at least 10 characters.";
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
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">Contact Us</p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                    Get in touch with Nuvora
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    Have a question about a course, enrollment, or teaching on Nuvora? Send us a message.
                </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Info Cards */}
                <div className="space-y-4 lg:col-span-4">
                    {[
                        { icon: Mail, title: "Email", value: "support@nuvora.dev" },
                        { icon: Clock, title: "Support Hours", value: "Mon – Fri, 9:00 AM – 6:00 PM" },
                        { icon: MapPin, title: "Location", value: "Remote-first education platform" },
                    ].map((item) => (
                        <div
                            key={item.title}
                            className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                                <item.icon className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                                <p className="mt-0.5 text-sm text-slate-600">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Form */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
                    {submitted ? (
                        <div className="py-10 text-center">
                            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                            <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                                Message received!
                            </h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Thanks for reaching out. Our team will get back to you soon.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSubmitted(false)}
                                className="mt-6 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Your Name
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
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    value={form.subject}
                                    onChange={(e) => handleChange("subject", e.target.value)}
                                    placeholder="How can we help?"
                                    className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.subject ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                        }`}
                                />
                                {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    value={form.message}
                                    onChange={(e) => handleChange("message", e.target.value)}
                                    placeholder="Tell us more..."
                                    className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${errors.message ? "border-rose-400" : "border-slate-200 focus:border-brand"
                                        }`}
                                />
                                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                            >
                                <Send className="h-4 w-4" />
                                Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
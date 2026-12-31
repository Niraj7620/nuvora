"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ArrowRight, Award, Compass, Users } from "lucide-react";

export default function AboutPage() {
    const { courses, instructors, categories } = useSelector((state) => state.catalog);
    const publishedCount = courses.filter((c) => c.status === "published").length;

    return (
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">About Nuvora</p>
                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                    Making practical education clear, structured, and accessible.
                </h1>
                <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                    Nuvora connects curious learners with experienced practitioners. Whether you
                    are starting from scratch or leveling up your career, every course focuses on
                    real-world skills you can apply right away.
                </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {[
                    { label: "Published Courses", value: publishedCount },
                    { label: "Course Categories", value: categories.length },
                    { label: "Expert Instructors", value: instructors.length },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
                    >
                        <p className="text-4xl font-extrabold text-brand">{stat.value}</p>
                        <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Values */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                    {
                        icon: Compass,
                        title: "Structured Learning Paths",
                        text: "Courses organized by clear categories, difficulty levels, and bite-sized lessons.",
                    },
                    {
                        icon: Users,
                        title: "Real Practitioners",
                        text: "Learn directly from engineers, designers, and mentors who build products daily.",
                    },
                    {
                        icon: Award,
                        title: "Measurable Progress",
                        text: "Track every completed lesson, review your enrollment history, and stay consistent.",
                    },
                ].map((item) => (
                    <div
                        key={item.title}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                            <item.icon className="h-5 w-5" />
                        </span>
                        <h2 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                    </div>
                ))}
            </div>

            <div className="mt-14 rounded-3xl bg-slate-900 p-8 text-white sm:p-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-extrabold">Ready to start learning?</h2>
                    <p className="mt-1 text-sm text-slate-300">
                        Browse our catalog and enroll in your first course today.
                    </p>
                </div>
                <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover shrink-0"
                >
                    Explore Courses <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </div>
    );
}
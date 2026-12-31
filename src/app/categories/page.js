"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import {
    ArrowRight,
    BookOpen,
    BrainCircuit,
    Cloud,
    Code2,
    Palette,
    Smartphone,
    TrendingUp,
    Users,
} from "lucide-react";

const CATEGORY_STYLES = {
    "web-development": {
        icon: Code2,
        gradient: "from-indigo-600 via-violet-600 to-purple-700",
        pill: "bg-indigo-50 text-indigo-700",
    },
    "data-science": {
        icon: BrainCircuit,
        gradient: "from-emerald-500 via-teal-600 to-cyan-700",
        pill: "bg-emerald-50 text-emerald-700",
    },
    "ui-ux-design": {
        icon: Palette,
        gradient: "from-rose-500 via-pink-600 to-fuchsia-700",
        pill: "bg-rose-50 text-rose-700",
    },
    "mobile-development": {
        icon: Smartphone,
        gradient: "from-sky-500 via-blue-600 to-indigo-700",
        pill: "bg-sky-50 text-sky-700",
    },
    "business-marketing": {
        icon: TrendingUp,
        gradient: "from-amber-500 via-orange-500 to-red-600",
        pill: "bg-amber-50 text-amber-700",
    },
    "cloud-devops": {
        icon: Cloud,
        gradient: "from-slate-700 via-slate-800 to-zinc-900",
        pill: "bg-slate-100 text-slate-700",
    },
};

const DEFAULT_STYLE = {
    icon: BookOpen,
    gradient: "from-teal-600 via-cyan-600 to-sky-700",
    pill: "bg-teal-50 text-teal-700",
};

export default function CategoriesPage() {
    const { categories, courses } = useSelector((state) => state.catalog);
    const published = courses.filter((c) => c.status === "published");

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">
                    Browse Topics
                </p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Course Categories
                </h1>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                    Choose a track to discover structured courses taught by Nuvora instructors.
                </p>
            </div>

            {/* Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => {
                    const catCourses = published.filter((c) => c.categoryId === cat.id);
                    const students = catCourses.reduce((sum, c) => sum + c.studentsCount, 0);
                    const style = CATEGORY_STYLES[cat.slug] || DEFAULT_STYLE;
                    const Icon = style.icon;

                    return (
                        <Link
                            key={cat.id}
                            href={`/courses?category=${cat.slug}`}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                        >
                            {/* Visual Gradient Banner */}
                            <div
                                className={`relative flex h-36 items-end justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${style.gradient}`}
                            >
                                {/* Decorative blur circles */}
                                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-xl" />
                                <div className="pointer-events-none absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-black/15 blur-xl" />

                                {/* Big translucent icon watermark */}
                                <Icon className="pointer-events-none absolute right-4 top-4 h-20 w-20 text-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />

                                <div className="relative z-10 flex items-center gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <h2 className="text-lg font-extrabold leading-tight drop-shadow-sm">
                                        {cat.name}
                                    </h2>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span
                                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${style.pill}`}
                                    >
                                        {catCourses.length} {catCourses.length === 1 ? "course" : "courses"}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                                        <Users className="h-3.5 w-3.5 text-slate-400" />
                                        {students.toLocaleString()} learners
                                    </span>
                                </div>

                                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                    {cat.description}
                                </p>

                                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 text-sm font-bold text-brand">
                                    <span>Explore courses</span>
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {categories.length === 0 && (
                <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <BookOpen className="mx-auto h-8 w-8 text-slate-300" />
                    <p className="mt-3 text-sm text-slate-500">No categories available yet.</p>
                </div>
            )}
        </div>
    );
}
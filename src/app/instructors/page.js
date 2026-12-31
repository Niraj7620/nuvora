"use client";

import { useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ArrowUpRight, BookOpen, Search, Star, Users } from "lucide-react";

export default function InstructorsPage() {
    const { instructors, courses } = useSelector((state) => state.catalog);
    const [query, setQuery] = useState("");

    const filtered = instructors.filter((inst) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        const text = `${inst.name} ${inst.title} ${inst.bio} ${(inst.expertise || []).join(" ")}`.toLowerCase();
        return text.includes(q);
    });

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                        Our Faculty
                    </p>
                    <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Meet the Instructors
                    </h1>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                        Learn directly from practicing engineers, designers, and mentors behind Nuvora.
                    </p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or skill..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-3.5 text-sm shadow-sm focus:border-brand focus:outline-none"
                    />
                </div>
            </div>

            {/* Editorial Portrait Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filtered.map((inst) => {
                    const courseCount = courses.filter(
                        (c) => c.instructorId === inst.id && c.status === "published"
                    ).length;

                    return (
                        <Link
                            key={inst.id}
                            href={`/instructors/${inst.id}`}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg hover:shadow-slate-900/5"
                        >
                            {/* Soft Portrait Frame */}
                            <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#f1ecf1]">
                                <img
                                    src={inst.image}
                                    alt={inst.name}
                                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                                />
                                {/* Subtle bottom vignette so rating pill sits calmly */}
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/20 to-transparent" />

                                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur-sm">
                                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                                    {inst.rating}
                                </span>

                                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-0 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-hover:text-brand">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </div>

                            {/* Clean Left-Aligned Body */}
                            <div className="flex flex-1 flex-col p-5">
                                <h2 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand">
                                    {inst.name}
                                </h2>
                                <p className="mt-0.5 text-xs font-semibold text-brand">
                                    {inst.title}
                                </p>

                                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                                    {inst.bio}
                                </p>

                                {/* Subtle hairline skill tags */}
                                <div className="mt-3.5 flex flex-wrap gap-1.5">
                                    {(inst.expertise || []).slice(0, 3).map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-md border border-slate-200/80 bg-slate-50/70 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* Bottom meta row locked cleanly */}
                                <div className="mt-auto pt-4">
                                    <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-500">
                                        <span className="inline-flex items-center gap-1.5">
                                            <Users className="h-3.5 w-3.5 text-slate-400" />
                                            {inst.studentsCount.toLocaleString()} students
                                        </span>
                                        <span className="inline-flex items-center gap-1.5">
                                            <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                                            {courseCount} {courseCount === 1 ? "course" : "courses"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <p className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                    No instructors match your search.
                </p>
            )}
        </div>
    );
}
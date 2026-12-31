"use client";

import { useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { BookOpen, Search, Star, Users } from "lucide-react";
import { getInitials } from "@/data/mockData";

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
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                        Our Teachers
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                        Instructors
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Learn directly from engineers, designers, and domain experts.
                    </p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or skill..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-brand focus:outline-none"
                    />
                </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filtered.map((inst) => {
                    const courseCount = courses.filter(
                        (c) => c.instructorId === inst.id && c.status === "published"
                    ).length;

                    return (
                        <Link
                            key={inst.id}
                            href={`/instructors/${inst.id}`}
                            className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
                        >
                            <span
                                className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-extrabold text-white ${inst.avatarColor}`}
                            >
                                {getInitials(inst.name)}
                            </span>

                            <h2 className="mt-4 text-base font-bold text-slate-900 group-hover:text-brand">
                                {inst.name}
                            </h2>
                            <p className="mt-0.5 text-xs font-semibold text-brand">{inst.title}</p>
                            <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-500">
                                {inst.bio}
                            </p>

                            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                                {(inst.expertise || []).slice(0, 3).map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto pt-4 flex w-full items-center justify-around border-t border-slate-100 text-xs font-semibold text-slate-600">
                                <span className="inline-flex items-center gap-1 text-amber-600">
                                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                    {inst.rating}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Users className="h-3.5 w-3.5 text-slate-400" />
                                    {inst.studentsCount.toLocaleString()}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                                    {courseCount}
                                </span>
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
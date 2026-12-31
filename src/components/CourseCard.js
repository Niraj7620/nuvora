"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import {
    ArrowRight,
    BookOpen,
    BrainCircuit,
    Clock,
    Cloud,
    Code2,
    Palette,
    Smartphone,
    Star,
    TrendingUp,
    Users,
} from "lucide-react";
import { formatPrice, getInitials } from "@/data/mockData";

const CATEGORY_ICONS = {
    "web-development": Code2,
    "data-science": BrainCircuit,
    "ui-ux-design": Palette,
    "mobile-development": Smartphone,
    "business-marketing": TrendingUp,
    "cloud-devops": Cloud,
};

export default function CourseCard({ course }) {
    const { categories, instructors, content } = useSelector((state) => state.catalog);

    const category = categories.find((c) => c.id === course.categoryId);
    const instructor = instructors.find((i) => i.id === course.instructorId);
    const lessonCount = content.filter((item) => item.courseId === course.id).length;

    const Icon = CATEGORY_ICONS[category?.slug] || BookOpen;

    return (
        <Link
            href={`/courses/${course.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
        >
            {/* Visual Gradient Banner (matching /categories style) */}
            <div
                className={`relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${course.gradient}`}
            >
                {/* Decorative soft glow circles */}
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 blur-xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-black/15 blur-xl" />

                {/* Oversized watermark icon */}
                <Icon className="pointer-events-none absolute right-3 top-6 h-24 w-24 text-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />

                {/* Top pills */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                        <Icon className="h-3 w-3" />
                        {category?.name || "Course"}
                    </span>
                    {course.badge && (
                        <span className="rounded-full bg-slate-950/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                            {course.badge}
                        </span>
                    )}
                </div>

                {/* Bottom icon badge + level */}
                <div className="relative z-10 flex items-end justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                            <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-md bg-black/25 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide backdrop-blur-sm">
                            {course.level}
                        </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 backdrop-blur-sm">
                        <ArrowRight className="h-4 w-4" />
                    </span>
                </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-brand" />
                        {lessonCount} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-brand" />
                        {course.durationHours}h
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-brand" />
                        {course.studentsCount.toLocaleString()}
                    </span>
                </div>

                <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 line-clamp-2 group-hover:text-brand">
                    {course.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 line-clamp-2">
                    {course.subtitle}
                </p>

                {/* Instructor */}
                <div className="mt-3.5 flex items-center gap-2.5">
                    <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white ${instructor?.avatarColor || "bg-brand"
                            }`}
                    >
                        {getInitials(instructor?.name)}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                        {instructor?.name || "Instructor"}
                    </span>
                </div>

                {/* Footer locked cleanly to bottom */}
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {course.rating}
                        <span className="font-normal text-slate-400">({course.reviewCount})</span>
                    </span>

                    <div className="flex items-baseline gap-2">
                        <span
                            className={`text-lg font-extrabold ${course.price === 0 ? "text-emerald-600" : "text-brand"
                                }`}
                        >
                            {formatPrice(course.price)}
                        </span>
                        {course.price > 0 && course.originalPrice > course.price && (
                            <span className="text-xs text-slate-400 line-through">
                                ${course.originalPrice}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}
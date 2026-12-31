"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { BookOpen, Clock, Star, Users } from "lucide-react";
import { formatPrice, getInitials } from "@/data/mockData";

export default function CourseCard({ course }) {
    const { categories, instructors, content } = useSelector((state) => state.catalog);

    const category = categories.find((c) => c.id === course.categoryId);
    const instructor = instructors.find((i) => i.id === course.instructorId);
    const lessonCount = content.filter((item) => item.courseId === course.id).length;

    return (
        <Link
            href={`/courses/${course.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
        >
            {/* Card Cover */}
            <div
                className={`relative flex aspect-[16/10] flex-col justify-between bg-gradient-to-br p-4 text-white ${course.gradient}`}
            >
                <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                        {category?.name || "Course"}
                    </span>
                    {course.badge && (
                        <span className="rounded-full bg-slate-950/45 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                            {course.badge}
                        </span>
                    )}
                </div>
                <h3 className="text-lg font-extrabold leading-snug line-clamp-2 drop-shadow-sm">
                    {course.title}
                </h3>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-4 text-xs text-slate-500">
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

                <p className="mt-3 text-base font-bold text-slate-900 line-clamp-2 group-hover:text-brand">
                    {course.title}
                </p>

                {/* Instructor */}
                <div className="mt-3 flex items-center gap-2.5">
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

                {/* Rating & Price */}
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
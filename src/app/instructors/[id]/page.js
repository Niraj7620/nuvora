"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { ArrowLeft, BookOpen, Mail, Star, Users } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { getInitials } from "@/data/mockData";

function InstructorDetailContent() {
    const { id } = useParams();
    const { instructors, courses } = useSelector((state) => state.catalog);

    const instructor = instructors.find((inst) => inst.id === id);

    if (!instructor) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-extrabold text-slate-900">Instructor not found</h1>
                <Link
                    href="/instructors"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Instructors
                </Link>
            </div>
        );
    }

    const instructorCourses = courses.filter(
        (c) => c.instructorId === instructor.id && c.status === "published"
    );

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <Link
                href="/instructors"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand"
            >
                <ArrowLeft className="h-4 w-4" /> All Instructors
            </Link>

            {/* Profile Header */}
            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <span
                        className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl text-3xl font-extrabold text-white ${instructor.avatarColor}`}
                    >
                        {getInitials(instructor.name)}
                    </span>

                    <div className="flex-1">
                        <h1 className="text-3xl font-extrabold text-slate-900">{instructor.name}</h1>
                        <p className="mt-1 text-sm font-bold text-brand">{instructor.title}</p>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                            {instructor.bio}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {(instructor.expertise || []).map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-5 text-sm font-semibold text-slate-700">
                            <span className="inline-flex items-center gap-1.5 text-amber-600">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                {instructor.rating} Rating
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-brand" />
                                {instructor.studentsCount.toLocaleString()} Students
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <BookOpen className="h-4 w-4 text-brand" />
                                {instructorCourses.length} Courses
                            </span>
                            {instructor.email && (
                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-normal">
                                    <Mail className="h-4 w-4" />
                                    {instructor.email}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Courses by this Instructor */}
            <section className="mt-12">
                <h2 className="text-2xl font-extrabold text-slate-900">
                    Courses by {instructor.name}
                </h2>
                {instructorCourses.length > 0 ? (
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {instructorCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                ) : (
                    <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                        No published courses yet.
                    </p>
                )}
            </section>
        </div>
    );
}

export default function InstructorDetailPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">
                    Loading instructor profile...
                </div>
            }
        >
            <InstructorDetailContent />
        </Suspense>
    );
}
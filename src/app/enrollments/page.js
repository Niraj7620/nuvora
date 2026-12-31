"use client";

import { useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, BookOpen, Calendar, CheckCircle2, PlayCircle } from "lucide-react";
import { loginSuccess } from "@/store/slices/authSlice";

export default function EnrollmentsPage() {
    const dispatch = useDispatch();
    const { currentUser, users } = useSelector((state) => state.auth);
    const { courses, instructors, content } = useSelector((state) => state.catalog);
    const { enrollments } = useSelector((state) => state.learning);

    const [statusFilter, setStatusFilter] = useState("all");

    if (!currentUser) {
        const demoStudent = users.find((u) => u.role === "student");
        return (
            <div className="mx-auto max-w-lg px-4 py-20 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <BookOpen className="h-7 w-7" />
                </span>
                <h1 className="mt-5 text-2xl font-extrabold text-slate-900">My Learning</h1>
                <p className="mt-2 text-sm text-slate-600">
                    Log in to view your enrolled courses, history, and lesson progress.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/login?next=/enrollments"
                        className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                    >
                        Log in
                    </Link>
                    {demoStudent && (
                        <button
                            type="button"
                            onClick={() => dispatch(loginSuccess(demoStudent))}
                            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
                        >
                            Demo as {demoStudent.name.split(" ")[0]}
                        </button>
                    )}
                </div>
            </div>
        );
    }

    const myEnrollments = enrollments.filter((e) => e.userId === currentUser.id);
    const visible =
        statusFilter === "all"
            ? myEnrollments
            : statusFilter === "completed"
                ? myEnrollments.filter((e) => e.progress === 100 || e.status === "completed")
                : myEnrollments.filter((e) => e.progress < 100 && e.status === "active");

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                        My Learning
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                        Enrollments &amp; Progress
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Welcome back, <span className="font-semibold text-slate-900">{currentUser.name}</span>.
                        You have {myEnrollments.length} enrolled{" "}
                        {myEnrollments.length === 1 ? "course" : "courses"}.
                    </p>
                </div>

                <Link
                    href="/courses"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                    Browse more courses <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            {/* Filter Tabs */}
            <div className="mt-7 flex flex-wrap gap-2">
                {[
                    { id: "all", label: `All (${myEnrollments.length})` },
                    {
                        id: "active",
                        label: `In Progress (${myEnrollments.filter((e) => e.progress < 100 && e.status === "active").length})`,
                    },
                    {
                        id: "completed",
                        label: `Completed (${myEnrollments.filter((e) => e.progress === 100 || e.status === "completed").length})`,
                    },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${statusFilter === tab.id
                            ? "bg-brand text-white"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Enrollment Cards */}
            {visible.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((enrollment) => {
                        const course = courses.find((c) => c.id === enrollment.courseId);
                        if (!course) return null;

                        const instructor = instructors.find((i) => i.id === course.instructorId);
                        const totalLessons = content.filter((cnt) => cnt.courseId === course.id).length;
                        const doneCount = enrollment.completedContentIds.length;
                        const isComplete = enrollment.progress === 100;

                        return (
                            <div
                                key={enrollment.id}
                                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                            >
                                <div
                                    className={`flex aspect-[16/9] flex-col justify-between bg-gradient-to-br p-4 text-white ${course.gradient}`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                                            {course.level}
                                        </span>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${isComplete ? "bg-emerald-500 text-white" : "bg-slate-950/45 text-white"
                                                }`}
                                        >
                                            {isComplete ? "Completed" : enrollment.status}
                                        </span>
                                    </div>
                                    <h2 className="text-lg font-extrabold leading-snug line-clamp-2">
                                        {course.title}
                                    </h2>
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    <p className="text-xs font-medium text-slate-500">
                                        {instructor?.name || "Instructor"}
                                    </p>

                                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                                        <Calendar className="h-3.5 w-3.5" />
                                        Enrolled on {enrollment.enrolledAt}
                                    </div>

                                    {/* Progress Bar + Button locked cleanly to bottom */}
                                    <div className="mt-auto pt-5 space-y-4">
                                        <div>
                                            <div className="flex items-center justify-between text-xs font-bold">
                                                <span className="text-slate-600">
                                                    {doneCount} / {totalLessons} lessons
                                                </span>
                                                <span className={isComplete ? "text-emerald-600" : "text-brand"}>
                                                    {enrollment.progress}%
                                                </span>
                                            </div>
                                            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/70">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-300 ${isComplete ? "bg-emerald-500" : "bg-brand"
                                                        }`}
                                                    style={{ width: `${enrollment.progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        <Link
                                            href={`/courses/${course.slug}/learn`}
                                            className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white shadow-sm transition-colors ${isComplete
                                                ? "bg-emerald-600 hover:bg-emerald-700"
                                                : "bg-brand hover:bg-brand-hover"
                                                }`}
                                        >
                                            {isComplete ? (
                                                <>
                                                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                                                    Review Course
                                                </>
                                            ) : (
                                                <>
                                                    <PlayCircle className="h-4 w-4 shrink-0" />
                                                    Continue Learning
                                                </>
                                            )}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
                    <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
                    <p className="mt-3 text-base font-bold text-slate-900">No courses here yet</p>
                    <p className="mt-1 text-sm text-slate-500">
                        Explore our catalog to enroll in a course and start tracking progress.
                    </p>
                    <Link
                        href="/courses"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                    >
                        Explore Courses
                    </Link>
                </div>
            )}
        </div>
    );
}
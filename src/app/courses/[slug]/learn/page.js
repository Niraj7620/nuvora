"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
    ArrowLeft,
    CheckCircle2,
    Circle,
    Clock,
    FileText,
    PlayCircle,
} from "lucide-react";
import { toggleLessonProgress } from "@/store/slices/learningSlice";

function LearnCourseContent() {
    const { slug } = useParams();
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.auth);
    const { courses, content } = useSelector((state) => state.catalog);
    const { enrollments } = useSelector((state) => state.learning);

    const course = courses.find((c) => c.slug === slug);
    const lessons = course
        ? [...content]
            .filter((item) => item.courseId === course.id)
            .sort((a, b) => a.order - b.order)
        : [];

    const [selectedLessonId, setSelectedLessonId] = useState(lessons[0]?.id || null);

    if (!course) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-extrabold text-slate-900">Course not found</h1>
                <Link
                    href="/enrollments"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to My Learning
                </Link>
            </div>
        );
    }

    const enrollment = currentUser
        ? enrollments.find((e) => e.userId === currentUser.id && e.courseId === course.id)
        : null;

    if (!currentUser || !enrollment) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-extrabold text-slate-900">Enroll to access lessons</h1>
                <p className="mt-2 text-sm text-slate-600">
                    Please log in and enroll in <strong>{course.title}</strong> to view its content.
                </p>
                <Link
                    href={`/courses/${course.slug}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                >
                    View Course Details
                </Link>
            </div>
        );
    }

    const activeLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0] || null;
    const completedIds = enrollment.completedContentIds || [];
    const isActiveDone = activeLesson ? completedIds.includes(activeLesson.id) : false;

    const handleToggle = (lessonId) => {
        dispatch(
            toggleLessonProgress({
                userId: currentUser.id,
                courseId: course.id,
                contentId: lessonId,
                totalLessons: lessons.length,
            })
        );
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                    <Link
                        href="/enrollments"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back to My Learning
                    </Link>
                    <h1 className="mt-1 text-2xl font-extrabold text-slate-900">{course.title}</h1>
                </div>

                <div className="w-full sm:w-64">
                    <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-600">
                            {completedIds.length} / {lessons.length} completed
                        </span>
                        <span className="text-brand">{enrollment.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                            className="h-full rounded-full bg-brand transition-all duration-300"
                            style={{ width: `${enrollment.progress}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Player + Lesson Sidebar */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Main Lesson Area */}
                <div className="lg:col-span-8">
                    {activeLesson ? (
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div
                                className={`flex aspect-video flex-col items-center justify-center bg-gradient-to-br p-8 text-center text-white ${course.gradient}`}
                            >
                                {activeLesson.type === "quiz" ? (
                                    <FileText className="h-14 w-14 opacity-90" />
                                ) : (
                                    <PlayCircle className="h-14 w-14 opacity-90" />
                                )}
                                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white/80">
                                    {activeLesson.section} · {activeLesson.type}
                                </p>
                                <h2 className="mt-1 text-2xl font-extrabold">{activeLesson.title}</h2>
                                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/80">
                                    <Clock className="h-3.5 w-3.5" /> {activeLesson.duration}
                                </p>
                                <p className="mt-4 max-w-md text-xs text-white/75">
                                    Video/content player placeholder — real video streaming or quiz content will
                                    plug in when we connect your Node.js API.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">{activeLesson.title}</h3>
                                    <p className="text-xs text-slate-500">
                                        Section: {activeLesson.section} · Duration: {activeLesson.duration}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleToggle(activeLesson.id)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${isActiveDone
                                            ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                            : "bg-brand text-white hover:bg-brand-hover"
                                        }`}
                                >
                                    <CheckCircle2 className="h-4 w-4" />
                                    {isActiveDone ? "Completed" : "Mark as Complete"}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
                            No lessons have been added to this course yet.
                        </div>
                    )}
                </div>

                {/* Lesson List Sidebar */}
                <aside className="lg:col-span-4">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3.5">
                            <h2 className="text-sm font-extrabold text-slate-900">
                                Course Lessons ({lessons.length})
                            </h2>
                        </div>

                        <ul className="divide-y divide-slate-100">
                            {lessons.map((lesson, idx) => {
                                const done = completedIds.includes(lesson.id);
                                const selected = activeLesson?.id === lesson.id;

                                return (
                                    <li key={lesson.id} className={selected ? "bg-brand/5" : ""}>
                                        <div className="flex items-start gap-3 px-4 py-3.5">
                                            <button
                                                type="button"
                                                onClick={() => handleToggle(lesson.id)}
                                                className="mt-0.5 shrink-0 cursor-pointer"
                                                aria-label="Toggle lesson completion"
                                            >
                                                {done ? (
                                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                                ) : (
                                                    <Circle className="h-5 w-5 text-slate-300 hover:text-brand" />
                                                )}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setSelectedLessonId(lesson.id)}
                                                className="flex-1 text-left cursor-pointer"
                                            >
                                                <p
                                                    className={`text-sm leading-snug ${selected ? "font-bold text-brand" : "font-medium text-slate-800"
                                                        }`}
                                                >
                                                    {idx + 1}. {lesson.title}
                                                </p>
                                                <p className="mt-0.5 text-xs text-slate-400">
                                                    {lesson.type} · {lesson.duration}
                                                </p>
                                            </button>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function LearnCoursePage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">
                    Loading course player...
                </div>
            }
        >
            <LearnCourseContent />
        </Suspense>
    );
}
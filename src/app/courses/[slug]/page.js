"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { Suspense } from "react";
import {
    ArrowLeft,
    BookOpen,
    CheckCircle2,
    Clock,
    Globe,
    Lock,
    PlayCircle,
    Star,
    Users,
} from "lucide-react";
import { addEnrollment, addToCart } from "@/store/slices/learningSlice";
import { formatPrice, getInitials } from "@/data/mockData";

function CourseDetailContent() {
    const { slug } = useParams();
    const router = useRouter();
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.auth);
    const { courses, categories, instructors, content } = useSelector((state) => state.catalog);
    const { enrollments, cart } = useSelector((state) => state.learning);

    const course = courses.find((c) => c.slug === slug);

    if (!course) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h1 className="text-2xl font-extrabold text-slate-900">Course not found</h1>
                <p className="mt-2 text-sm text-slate-500">This course may have been removed.</p>
                <Link
                    href="/courses"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white"
                >
                    <ArrowLeft className="h-4 w-4" /> Back to Courses
                </Link>
            </div>
        );
    }

    const category = categories.find((c) => c.id === course.categoryId);
    const instructor = instructors.find((i) => i.id === course.instructorId);
    const lessons = content.filter((item) => item.courseId === course.id);

    const isEnrolled = currentUser
        ? enrollments.some((e) => e.userId === currentUser.id && e.courseId === course.id)
        : false;
    const inCart = cart.includes(course.id);

    const handleEnroll = () => {
        if (!currentUser) {
            router.push(`/login?next=/courses/${course.slug}`);
            return;
        }

        if (course.price === 0) {
            dispatch(
                addEnrollment({
                    id: `enr-${Date.now()}`,
                    userId: currentUser.id,
                    courseId: course.id,
                    status: "active",
                    progress: 0,
                    completedContentIds: [],
                    enrolledAt: new Date().toISOString().slice(0, 10),
                })
            );
            router.push(`/courses/${course.slug}/learn`);
            return;
        }

        if (!inCart) dispatch(addToCart(course.id));
        router.push(`/payment?courseId=${course.id}`);
    };

    return (
        <div>
            {/* Dark Header */}
            <section className="bg-slate-900 text-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <Link href="/courses" className="hover:text-white">Courses</Link>
                            <span>/</span>
                            <Link
                                href={`/courses?category=${category?.slug || ""}`}
                                className="text-teal-300 hover:underline"
                            >
                                {category?.name || "General"}
                            </Link>
                        </div>

                        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            {course.title}
                        </h1>
                        <p className="mt-3 text-base leading-relaxed text-slate-300">
                            {course.subtitle}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-300">
                            <span className="inline-flex items-center gap-1 font-bold text-amber-400">
                                <Star className="h-4 w-4 fill-amber-400" />
                                {course.rating} ({course.reviewCount})
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Users className="h-4 w-4 text-slate-400" />
                                {course.studentsCount.toLocaleString()} students
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-4 w-4 text-slate-400" />
                                {course.durationHours}h total
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Globe className="h-4 w-4 text-slate-400" />
                                {course.language}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content + Sticky Enroll Card */}
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <div className="space-y-8 lg:col-span-8">
                        {/* Syllabus */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-extrabold text-slate-900">What you&apos;ll learn</h2>
                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {(course.syllabus || []).map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <h2 className="text-xl font-extrabold text-slate-900">Course Description</h2>
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                                {course.description}
                            </p>
                        </div>

                        {/* Course Content */}
                        <div>
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-extrabold text-slate-900">Course Content</h2>
                                <span className="text-xs font-semibold text-slate-500">
                                    {lessons.length} lessons
                                </span>
                            </div>

                            <div className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                                {lessons.length > 0 ? (
                                    lessons.map((lesson) => (
                                        <div
                                            key={lesson.id}
                                            className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                {lesson.isPreview || isEnrolled ? (
                                                    <PlayCircle className="h-4 w-4 shrink-0 text-brand" />
                                                ) : (
                                                    <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                                                )}
                                                <div className="min-w-0">
                                                    <p className="truncate font-medium text-slate-800">{lesson.title}</p>
                                                    <p className="text-xs text-slate-400">{lesson.section} · {lesson.type}</p>
                                                </div>
                                            </div>
                                            <span className="font-mono text-xs text-slate-400 shrink-0">
                                                {lesson.duration}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="p-6 text-sm text-slate-500">Lessons coming soon.</p>
                                )}
                            </div>
                        </div>

                        {/* Instructor */}
                        {instructor && (
                            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h2 className="text-xl font-extrabold text-slate-900">Instructor</h2>
                                <Link href={`/instructors/${instructor.id}`} className="mt-4 flex items-start gap-4 group">
                                    <span
                                        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold text-white ${instructor.avatarColor}`}
                                    >
                                        {getInitials(instructor.name)}
                                    </span>
                                    <div>
                                        <h3 className="text-base font-bold text-slate-900 group-hover:text-brand">
                                            {instructor.name}
                                        </h3>
                                        <p className="text-xs font-semibold text-brand">{instructor.title}</p>
                                        <p className="mt-2 text-sm text-slate-600">{instructor.bio}</p>
                                    </div>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Sticky Purchase Card */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                            <div className={`aspect-[16/9] bg-gradient-to-br p-5 text-white flex flex-col justify-end ${course.gradient}`}>
                                <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                                    {course.level}
                                </span>
                                <p className="mt-1 text-lg font-extrabold leading-snug">{course.title}</p>
                            </div>

                            <div className="p-6">
                                <div className="flex items-baseline gap-2.5">
                                    <span
                                        className={`text-3xl font-extrabold ${course.price === 0 ? "text-emerald-600" : "text-slate-900"
                                            }`}
                                    >
                                        {formatPrice(course.price)}
                                    </span>
                                    {course.price > 0 && course.originalPrice > course.price && (
                                        <span className="text-sm text-slate-400 line-through">
                                            ${course.originalPrice}
                                        </span>
                                    )}
                                </div>

                                {isEnrolled ? (
                                    <Link
                                        href={`/courses/${course.slug}/learn`}
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                                    >
                                        <BookOpen className="h-4 w-4" /> Go to Course Content
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleEnroll}
                                        className="mt-5 w-full rounded-xl bg-brand py-3 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                                    >
                                        {course.price === 0 ? "Enroll for Free" : "Enroll Now"}
                                    </button>
                                )}

                                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                                    <li>• Lifetime access to all lessons</li>
                                    <li>• Track completion progress</li>
                                    <li>• Updated {course.updatedAt}</li>
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
}

export default function CourseDetailPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">
                    Loading course details...
                </div>
            }
        >
            <CourseDetailContent />
        </Suspense>
    );
}
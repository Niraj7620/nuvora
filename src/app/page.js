"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { ArrowRight, BookOpen, Search, ShieldCheck, Sparkles, Star, Users } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import { getInitials } from "@/data/mockData";

export default function HomePage() {
  const router = useRouter();
  const { categories, courses, instructors } = useSelector((state) => state.catalog);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const publishedCourses = courses.filter((c) => c.status === "published");
  const featuredCourses =
    selectedCategory === "all"
      ? publishedCourses
      : publishedCourses.filter((c) => c.categoryId === selectedCategory);

  const totalStudents = publishedCourses.reduce((sum, c) => sum + c.studentsCount, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses");
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1.5 text-xs font-bold text-brand">
                <Sparkles className="h-3.5 w-3.5" />
                Welcome to Nuvora
              </span>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                Build real skills with{" "}
                <span className="text-brand">guided online courses</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Explore practical categories, learn directly from experienced
                instructors, enroll in minutes, and track your learning progress.
              </p>

              <form onSubmit={handleSearch} className="mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search courses by title or skill..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm focus:border-brand focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                >
                  Search
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Platform Snapshot */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-100 bg-white p-5">
                    <Users className="h-5 w-5 text-brand" />
                    <p className="mt-3 text-2xl font-extrabold text-slate-900">
                      {totalStudents.toLocaleString()}+
                    </p>
                    <p className="text-xs text-slate-500">Enrolled Students</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-white p-5">
                    <BookOpen className="h-5 w-5 text-emerald-600" />
                    <p className="mt-3 text-2xl font-extrabold text-slate-900">
                      {publishedCourses.length}
                    </p>
                    <p className="text-xs text-slate-500">Live Courses</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-white p-5">
                    <Star className="h-5 w-5 text-amber-500" />
                    <p className="mt-3 text-2xl font-extrabold text-slate-900">4.8</p>
                    <p className="text-xs text-slate-500">Average Rating</p>
                  </div>
                  <div className="rounded-2xl border border-slate-100 bg-white p-5">
                    <ShieldCheck className="h-5 w-5 text-sky-600" />
                    <p className="mt-3 text-2xl font-extrabold text-slate-900">
                      {instructors.length}
                    </p>
                    <p className="text-xs text-slate-500">Expert Instructors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Categories</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Top Categories
            </h2>
          </div>
          <Link href="/categories" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            All Categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = publishedCourses.filter((c) => c.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/courses?category=${cat.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 group-hover:text-brand">
                    {cat.name}
                  </h3>
                  <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold text-brand">
                    {count}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand">Featured</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Explore Popular Courses
            </h2>
          </div>
          <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            View All Courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${selectedCategory === "all"
              ? "bg-brand text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${selectedCategory === cat.id
                ? "bg-brand text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.length > 0 ? (
            featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <p className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No courses in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* Instructors */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand">Instructors</p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Learn from Nuvora Instructors
              </h2>
            </div>
            <Link href="/instructors" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
              All Instructors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {instructors.map((inst) => (
              <Link
                key={inst.id}
                href={`/instructors/${inst.id}`}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center transition-all hover:border-brand/40 hover:bg-white hover:shadow-md"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-extrabold text-white ${inst.avatarColor}`}
                >
                  {getInitials(inst.name)}
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{inst.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-brand">{inst.title}</p>
                <p className="mt-2 line-clamp-2 text-xs text-slate-500">{inst.bio}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Search, SlidersHorizontal, X } from "lucide-react";
import CourseCard from "@/components/CourseCard";

function CoursesCatalogContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { categories, courses, instructors } = useSelector((state) => state.catalog);

    const [query, setQuery] = useState(searchParams.get("q") || "");
    const [categorySlug, setCategorySlug] = useState(searchParams.get("category") || "all");
    const [level, setLevel] = useState("all");
    const [priceType, setPriceType] = useState("all");
    const [sortBy, setSortBy] = useState("popular");

    useEffect(() => {
        setQuery(searchParams.get("q") || "");
        setCategorySlug(searchParams.get("category") || "all");
    }, [searchParams]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matchedCat = categories.find((c) => c.slug === categorySlug);

        const list = courses
            .filter((c) => c.status === "published")
            .filter((course) => {
                if (categorySlug !== "all" && course.categoryId !== matchedCat?.id) return false;
                if (level !== "all" && course.level !== level) return false;
                if (priceType === "free" && course.price !== 0) return false;
                if (priceType === "paid" && course.price === 0) return false;

                if (q) {
                    const inst = instructors.find((i) => i.id === course.instructorId);
                    const text = `${course.title} ${course.subtitle} ${course.description} ${inst?.name || ""}`.toLowerCase();
                    if (!text.includes(q)) return false;
                }
                return true;
            });

        const sorted = [...list];
        if (sortBy === "popular") sorted.sort((a, b) => b.studentsCount - a.studentsCount);
        if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
        if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
        if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
        return sorted;
    }, [courses, categories, instructors, query, categorySlug, level, priceType, sortBy]);

    const clearFilters = () => {
        setQuery("");
        setCategorySlug("all");
        setLevel("all");
        setPriceType("all");
        setSortBy("popular");
        router.replace("/courses");
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        All Courses
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Showing <span className="font-bold text-slate-900">{filtered.length}</span>{" "}
                        {filtered.length === 1 ? "course" : "courses"}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative flex-1 sm:flex-none">
                        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search courses..."
                            className="w-full sm:w-64 rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-brand focus:outline-none"
                        />
                    </div>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-brand focus:outline-none"
                    >
                        <option value="popular">Most Popular</option>
                        <option value="rating">Highest Rated</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Layout: Sidebar + Grid */}
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <aside className="lg:col-span-3">
                    <div className="sticky top-24 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
                                <SlidersHorizontal className="h-4 w-4 text-brand" />
                                Filters
                            </span>
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-xs font-semibold text-brand hover:underline cursor-pointer"
                            >
                                Reset
                            </button>
                        </div>

                        {/* Category */}
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Category
                            </h3>
                            <div className="mt-2.5 space-y-1">
                                <button
                                    type="button"
                                    onClick={() => setCategorySlug("all")}
                                    className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm cursor-pointer ${categorySlug === "all"
                                            ? "bg-brand/10 font-bold text-brand"
                                            : "text-slate-700 hover:bg-slate-100"
                                        }`}
                                >
                                    All Categories
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setCategorySlug(cat.slug)}
                                        className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm cursor-pointer ${categorySlug === cat.slug
                                                ? "bg-brand/10 font-bold text-brand"
                                                : "text-slate-700 hover:bg-slate-100"
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Level */}
                        <div className="border-t border-slate-100 pt-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Level
                            </h3>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                                {["all", "Beginner", "Intermediate", "Advanced"].map((lvl) => (
                                    <button
                                        key={lvl}
                                        type="button"
                                        onClick={() => setLevel(lvl)}
                                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${level === lvl
                                                ? "bg-brand text-white"
                                                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                            }`}
                                    >
                                        {lvl === "all" ? "All" : lvl}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price */}
                        <div className="border-t border-slate-100 pt-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Price
                            </h3>
                            <div className="mt-2.5 flex gap-2">
                                {["all", "free", "paid"].map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => setPriceType(p)}
                                        className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold capitalize cursor-pointer ${priceType === p
                                                ? "bg-slate-900 text-white"
                                                : "border border-slate-200 text-slate-700 hover:border-slate-300"
                                            }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Results */}
                <div className="lg:col-span-9">
                    {(query || categorySlug !== "all" || level !== "all" || priceType !== "all") && (
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand cursor-pointer"
                                >
                                    “{query}” <X className="h-3 w-3" />
                                </button>
                            )}
                            {categorySlug !== "all" && (
                                <button
                                    type="button"
                                    onClick={() => setCategorySlug("all")}
                                    className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand cursor-pointer"
                                >
                                    {categories.find((c) => c.slug === categorySlug)?.name} <X className="h-3 w-3" />
                                </button>
                            )}
                        </div>
                    )}

                    {filtered.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {filtered.map((course) => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-14 text-center">
                            <p className="text-base font-bold text-slate-900">No courses found</p>
                            <p className="mt-1 text-sm text-slate-500">
                                Try clearing a filter or searching another topic.
                            </p>
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-hover cursor-pointer"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function CoursesPage() {
    return (
        <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">Loading courses...</div>}>
            <CoursesCatalogContent />
        </Suspense>
    );
}
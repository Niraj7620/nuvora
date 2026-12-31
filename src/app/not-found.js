import Link from "next/link";
import { ArrowLeft, Compass, Home, Search } from "lucide-react";

export default function NotFound() {
    return (
        <section className="relative overflow-hidden py-20 sm:py-28">
            {/* Soft decorative glow */}
            <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
            <div className="pointer-events-none absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
                {/* Floating Icon Badge */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/20 bg-white text-brand shadow-lg shadow-slate-900/5">
                    <Compass className="h-8 w-8" />
                </div>

                {/* Big Gradient 404 */}
                <p className="mt-6 bg-gradient-to-br from-slate-900 via-brand to-teal-400 bg-clip-text text-8xl font-black tracking-tighter text-transparent sm:text-9xl">
                    404
                </p>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    Looks like this lesson went missing
                </h1>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                    The page you&apos;re looking for might have been moved, renamed, or doesn&apos;t
                    exist on Nuvora yet.
                </p>

                {/* Primary Actions */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-hover"
                    >
                        <Home className="h-4 w-4" />
                        Back to Home
                    </Link>
                    <Link
                        href="/courses"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:border-brand/40 hover:text-brand"
                    >
                        <Search className="h-4 w-4" />
                        Explore Courses
                    </Link>
                </div>

                {/* Quick Links Card */}
                <div className="mt-12 rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Popular destinations
                    </p>
                    <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                        {[
                            { href: "/categories", label: "Categories" },
                            { href: "/instructors", label: "Instructors" },
                            { href: "/enrollments", label: "My Learning" },
                            { href: "/about", label: "About Us" },
                            { href: "/contact", label: "Contact" },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <Link
                    href="/"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Return to Nuvora homepage
                </Link>
            </div>
        </section>
    );
}
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-20 border-t border-slate-200 bg-[#0f172a] text-slate-300">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <Link href="/" className="flex items-center gap-2.5 text-white">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#553cdf]">
                                <GraduationCap className="h-5 w-5" />
                            </span>
                            <span className="text-lg font-extrabold tracking-tight">Nuvora</span>
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed text-slate-400">
                            Browse expert-led courses, learn at your own pace, and track every
                            milestone in one modern education platform.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                            Explore
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
                            <li><Link href="/courses" className="hover:text-white">All Courses</Link></li>
                            <li><Link href="/instructors" className="hover:text-white">Instructors</Link></li>
                            <li><Link href="/enrollments" className="hover:text-white">My Enrollments</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                            Platform
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                            <li><Link href="/profile" className="hover:text-white">User Profile</Link></li>
                            <li><Link href="/admin" className="hover:text-white">Admin Dashboard</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                            Contact
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                            <li>support@nuvora.dev</li>
                            <li>Mon – Fri, 9:00 AM – 6:00 PM</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
                    <p>© 2026 Nuvora. All rights reserved.</p>
                    <p>Next.js · JavaScript · Redux Toolkit · Tailwind CSS</p>
                </div>
            </div>
        </footer>
    );
}
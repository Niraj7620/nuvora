"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
    BookOpen,
    ChevronDown,
    GraduationCap,
    LogOut,
    Menu,
    Search,
    ShieldCheck,
    ShoppingCart,
    User,
    X,
} from "lucide-react";
import { logout } from "@/store/slices/authSlice";
import { getInitials } from "@/data/mockData";

export default function Navbar() {
    const router = useRouter();
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.auth);
    const { cart } = useSelector((state) => state.learning);

    const [search, setSearch] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        const q = search.trim();
        router.push(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses");
        setMobileOpen(false);
    };

    const handleLogout = () => {
        dispatch(logout());
        setMenuOpen(false);
        setMobileOpen(false);
        router.push("/");
    };

    return (
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Brand */}
                <Link href="/" className="flex shrink-0 items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                        <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-slate-900">
                        Nuvora
                    </span>
                </Link>

                {/* Search */}
                <form onSubmit={handleSearch} className="relative hidden max-w-sm flex-1 md:flex">
                    <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search courses..."
                        className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-brand focus:bg-white focus:outline-none"
                    />
                </form>

                {/* Desktop Links */}
                <nav className="hidden items-center gap-1 text-sm font-medium text-slate-700 lg:flex">
                    <Link href="/courses" className="rounded-lg px-3 py-2 hover:bg-slate-100">
                        Explore
                    </Link>
                    <Link href="/categories" className="rounded-lg px-3 py-2 hover:bg-slate-100">
                        Categories
                    </Link>
                    <Link href="/instructors" className="rounded-lg px-3 py-2 hover:bg-slate-100">
                        Instructors
                    </Link>
                    <Link href="/enrollments" className="rounded-lg px-3 py-2 hover:bg-slate-100">
                        My Learning
                    </Link>
                    <Link href="/about" className="rounded-lg px-3 py-2 hover:bg-slate-100">
                        About
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                    <Link
                        href="/payment"
                        className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
                        aria-label="Checkout cart"
                    >
                        <ShoppingCart className="h-5 w-5" />
                        {cart.length > 0 && (
                            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {currentUser ? (
                        <div className="relative hidden sm:block">
                            <button
                                type="button"
                                onClick={() => setMenuOpen((prev) => !prev)}
                                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-sm font-semibold text-slate-800 hover:border-slate-300 cursor-pointer"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                                    {getInitials(currentUser.name)}
                                </span>
                                <span className="max-w-[100px] truncate">
                                    {currentUser.name.split(" ")[0]}
                                </span>
                                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                            </button>

                            {menuOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                                    <div className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                                        <div className="border-b border-slate-100 px-3 py-2">
                                            <p className="truncate text-sm font-bold text-slate-900">{currentUser.name}</p>
                                            <p className="truncate text-xs text-slate-500">{currentUser.email}</p>
                                            <span className="mt-1 inline-block rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-bold uppercase text-brand">
                                                {currentUser.role}
                                            </span>
                                        </div>
                                        <div className="py-1 text-sm text-slate-700">
                                            <Link
                                                href="/profile"
                                                onClick={() => setMenuOpen(false)}
                                                className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-slate-50"
                                            >
                                                <User className="h-4 w-4 text-slate-400" /> Profile
                                            </Link>
                                            <Link
                                                href="/enrollments"
                                                onClick={() => setMenuOpen(false)}
                                                className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-slate-50"
                                            >
                                                <BookOpen className="h-4 w-4 text-slate-400" /> My Learning
                                            </Link>
                                            {(currentUser.role === "admin" || currentUser.role === "instructor") && (
                                                <Link
                                                    href="/admin"
                                                    onClick={() => setMenuOpen(false)}
                                                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-brand hover:bg-brand/5"
                                                >
                                                    <ShieldCheck className="h-4 w-4" /> Dashboard
                                                </Link>
                                            )}
                                        </div>
                                        <div className="border-t border-slate-100 pt-1">
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 cursor-pointer"
                                            >
                                                <LogOut className="h-4 w-4" /> Sign out
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="hidden items-center gap-2 sm:flex">
                            <Link
                                href="/login"
                                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/signup"
                                className="rounded-lg bg-brand px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-slate-100 lg:hidden cursor-pointer"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-4 space-y-2 lg:hidden">
                    <form onSubmit={handleSearch} className="relative mb-3">
                        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search courses..."
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-brand focus:outline-none"
                        />
                    </form>
                    {[
                        { href: "/courses", label: "Explore" },
                        { href: "/categories", label: "Categories" },
                        { href: "/instructors", label: "Instructors" },
                        { href: "/enrollments", label: "My Learning" },
                        { href: "/about", label: "About" },
                        { href: "/contact", label: "Contact" },
                        { href: "/admin", label: "Dashboard" },
                    ].map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div className="flex gap-2 border-t border-slate-100 pt-3">
                        {currentUser ? (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full rounded-xl border border-rose-200 py-2 text-sm font-semibold text-rose-600"
                            >
                                Sign out ({currentUser.name.split(" ")[0]})
                            </button>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 rounded-xl border border-slate-200 py-2 text-center text-sm font-semibold"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/signup"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 rounded-xl bg-brand py-2 text-center text-sm font-semibold text-white"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
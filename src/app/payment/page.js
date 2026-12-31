"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
    ArrowRight,
    Building2,
    CreditCard,
    Lock,
    Smartphone,
    Trash2,
} from "lucide-react";
import {
    addEnrollment,
    addPayment,
    clearCart,
    removeFromCart,
} from "@/store/slices/learningSlice";
import { formatPrice } from "@/data/mockData";

const METHODS = [
    { id: "card", label: "Credit / Debit Card", icon: CreditCard },
    { id: "upi", label: "UPI", icon: Smartphone },
    { id: "netbanking", label: "Net Banking", icon: Building2 },
];

function PaymentContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const dispatch = useDispatch();

    const { currentUser } = useSelector((state) => state.auth);
    const { courses, instructors } = useSelector((state) => state.catalog);
    const { cart } = useSelector((state) => state.learning);

    const queryCourseId = searchParams.get("courseId");
    const itemIds = cart.length > 0 ? cart : queryCourseId ? [queryCourseId] : [];
    const items = itemIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean);
    const total = items.reduce((sum, c) => sum + c.price, 0);

    const [method, setMethod] = useState("card");
    const [cardName, setCardName] = useState(currentUser?.name || "");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [upiId, setUpiId] = useState("");
    const [bank, setBank] = useState("");
    const [error, setError] = useState("");
    const [processing, setProcessing] = useState(false);

    if (!currentUser) {
        return (
            <div className="mx-auto max-w-lg px-4 py-20 text-center">
                <Lock className="mx-auto h-10 w-10 text-brand" />
                <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
                    Log in to complete payment
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    Sign in to enroll in courses and save your payment receipt.
                </p>
                <Link
                    href="/login?next=/payment"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                >
                    Go to Login <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="mx-auto max-w-lg px-4 py-20 text-center">
                <CreditCard className="mx-auto h-10 w-10 text-slate-300" />
                <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
                    Your cart is empty
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    Pick a course to enroll in before heading to checkout.
                </p>
                <Link
                    href="/courses"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-hover"
                >
                    Browse Courses <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        );
    }

    const validate = () => {
        if (method === "card") {
            if (!cardName.trim()) return "Enter the cardholder name.";
            if (cardNumber.replace(/\s+/g, "").length < 12) return "Enter a valid card number.";
            if (!/^\d{2}\/\d{2}$/.test(expiry.trim())) return "Use MM/YY format for expiry.";
            if (cvv.trim().length < 3) return "Enter a valid CVV.";
        }
        if (method === "upi" && !upiId.includes("@")) {
            return "Enter a valid UPI ID (e.g., name@upi).";
        }
        if (method === "netbanking" && !bank) {
            return "Please select your bank.";
        }
        return "";
    };

    const handlePay = (e) => {
        e.preventDefault();
        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setError("");
        setProcessing(true);

        const txnRef = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
        const today = new Date().toISOString().slice(0, 10);

        setTimeout(() => {
            items.forEach((course, idx) => {
                dispatch(
                    addPayment({
                        id: `pay-${Date.now()}-${idx}`,
                        userId: currentUser.id,
                        courseId: course.id,
                        amount: course.price,
                        method,
                        status: "paid",
                        transactionRef: txnRef,
                        paidAt: today,
                    })
                );
                dispatch(
                    addEnrollment({
                        id: `enr-${Date.now()}-${idx}`,
                        userId: currentUser.id,
                        courseId: course.id,
                        status: "active",
                        progress: 0,
                        completedContentIds: [],
                        enrolledAt: today,
                    })
                );
            });

            dispatch(clearCart());
            setProcessing(false);
            router.push(`/payment/confirmation?ref=${encodeURIComponent(txnRef)}`);
        }, 600);
    };

    return (
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Payment &amp; Checkout
            </h1>
            <p className="mt-1 text-sm text-slate-600">
                Frontend demo checkout — no real charge is made.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Payment Form */}
                <form
                    onSubmit={handlePay}
                    noValidate
                    className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
                >
                    <div>
                        <h2 className="text-base font-bold text-slate-900">Select Payment Method</h2>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {METHODS.map((m) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => {
                                        setMethod(m.id);
                                        setError("");
                                    }}
                                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-xs font-bold transition-colors cursor-pointer ${method === m.id
                                            ? "border-brand bg-brand/5 text-brand"
                                            : "border-slate-200 text-slate-600 hover:border-slate-300"
                                        }`}
                                >
                                    <m.icon className="h-5 w-5" />
                                    <span>{m.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                            {error}
                        </div>
                    )}

                    {method === "card" && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Cardholder Name
                                </label>
                                <input
                                    type="text"
                                    value={cardName}
                                    onChange={(e) => setCardName(e.target.value)}
                                    placeholder="Aarav Patel"
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Card Number
                                </label>
                                <input
                                    type="text"
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value)}
                                    placeholder="4242 4242 4242 4242"
                                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm focus:border-brand focus:bg-white focus:outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Expiry (MM/YY)
                                    </label>
                                    <input
                                        type="text"
                                        maxLength={5}
                                        value={expiry}
                                        onChange={(e) => setExpiry(e.target.value)}
                                        placeholder="12/29"
                                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm focus:border-brand focus:bg-white focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                        CVV
                                    </label>
                                    <input
                                        type="text"
                                        maxLength={4}
                                        value={cvv}
                                        onChange={(e) => setCvv(e.target.value)}
                                        placeholder="424"
                                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm focus:border-brand focus:bg-white focus:outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {method === "upi" && (
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                UPI ID
                            </label>
                            <input
                                type="text"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                placeholder="yourname@okaxis"
                                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                            />
                        </div>
                    )}

                    {method === "netbanking" && (
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                                Choose Bank
                            </label>
                            <select
                                value={bank}
                                onChange={(e) => setBank(e.target.value)}
                                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none"
                            >
                                <option value="">Select a bank...</option>
                                <option value="HDFC Bank">HDFC Bank</option>
                                <option value="ICICI Bank">ICICI Bank</option>
                                <option value="State Bank of India">State Bank of India</option>
                                <option value="Axis Bank">Axis Bank</option>
                            </select>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60 cursor-pointer"
                    >
                        <Lock className="h-4 w-4" />
                        {processing ? "Processing payment..." : `Pay $${total} & Enroll`}
                    </button>
                </form>

                {/* Order Summary */}
                <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
                    <h2 className="text-lg font-extrabold text-slate-900">Order Summary</h2>

                    <ul className="mt-4 divide-y divide-slate-100">
                        {items.map((course) => {
                            const inst = instructors.find((i) => i.id === course.instructorId);
                            return (
                                <li key={course.id} className="flex items-start justify-between gap-3 py-3.5">
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-slate-900">{course.title}</p>
                                        <p className="text-xs text-slate-500">{inst?.name || "Instructor"}</p>
                                        {cart.includes(course.id) && (
                                            <button
                                                type="button"
                                                onClick={() => dispatch(removeFromCart(course.id))}
                                                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                                            >
                                                <Trash2 className="h-3 w-3" /> Remove
                                            </button>
                                        )}
                                    </div>
                                    <span className="text-sm font-extrabold text-slate-900 shrink-0">
                                        {formatPrice(course.price)}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-base font-extrabold text-slate-900">
                        <span>Total Due</span>
                        <span className="text-brand">${total}</span>
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function PaymentPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-500">
                    Loading checkout...
                </div>
            }
        >
            <PaymentContent />
        </Suspense>
    );
}
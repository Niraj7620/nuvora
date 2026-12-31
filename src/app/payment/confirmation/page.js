"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { ArrowRight, CheckCircle2, Receipt } from "lucide-react";

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const ref = searchParams.get("ref");

    const { payments } = useSelector((state) => state.learning);
    const { courses } = useSelector((state) => state.catalog);

    const matchedPayments = ref
        ? payments.filter((p) => p.transactionRef === ref)
        : [];
    const totalPaid = matchedPayments.reduce((sum, p) => sum + p.amount, 0);

    return (
        <div className="mx-auto max-w-2xl px-4 py-16">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                </span>

                <h1 className="mt-5 text-3xl font-extrabold text-slate-900">
                    Payment Confirmed!
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    Your enrollment is active. You can start learning right away.
                </p>

                {matchedPayments.length > 0 && (
                    <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                            <span className="inline-flex items-center gap-1.5">
                                <Receipt className="h-4 w-4 text-brand" /> Receipt
                            </span>
                            <span className="font-mono text-slate-900">{ref}</span>
                        </div>

                        <ul className="divide-y divide-slate-200/70">
                            {matchedPayments.map((pay) => {
                                const course = courses.find((c) => c.id === pay.courseId);
                                return (
                                    <li key={pay.id} className="flex items-center justify-between py-3 text-sm">
                                        <span className="font-semibold text-slate-800">
                                            {course?.title || pay.courseId}
                                        </span>
                                        <span className="font-bold text-slate-900">${pay.amount}</span>
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-slate-500">
                            <span className="uppercase">Method: {matchedPayments[0].method}</span>
                            <span>Date: {matchedPayments[0].paidAt}</span>
                            <span className="text-sm font-extrabold text-emerald-600">
                                Total Paid: ${totalPaid}
                            </span>
                        </div>
                    </div>
                )}

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/enrollments"
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-hover"
                    >
                        Go to My Learning <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                        href="/courses"
                        className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-slate-800 hover:bg-slate-50"
                    >
                        Browse More Courses
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function PaymentConfirmationPage() {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-slate-500">
                    Loading receipt...
                </div>
            }
        >
            <ConfirmationContent />
        </Suspense>
    );
}
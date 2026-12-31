"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Check, Copy, Home, RotateCcw } from "lucide-react";

export default function ErrorPage({ error, reset }) {

    const isDev = process.env.NODE_ENV === "development";

    const [copied, setCopied] = useState(false);

    useEffect(() => {
        console.error("Nuvora runtime error:", error);
    }, [error]);

    const errorMessage = error?.message || "An unexpected error occurred.";
    const errorName = error?.name || "Error";
    const errorDigest = error?.digest;
    const errorStack = error?.stack;

    const handleCopy = async () => {
        const details = isDev
            ? [
                `${errorName}: ${errorMessage}`,
                errorDigest ? `Digest: ${errorDigest}` : null,
                errorStack ? `\n${errorStack}` : null,
            ]
                .filter(Boolean)
                .join("\n")
            : errorDigest
                ? `Error Digest: ${errorDigest}`
                : "Unexpected error on Nuvora.";

        try {
            await navigator.clipboard.writeText(details);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard blocked in some contexts
        }
    };

    return (
        <section className="relative overflow-hidden py-16 sm:py-24">
            {/* Soft warning glow */}
            <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-500/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-900/5 sm:p-10">
                    {/* Header */}
                    <div className="flex flex-col items-center text-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
                            <AlertTriangle className="h-7 w-7" />
                        </span>

                        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Something went wrong
                        </h1>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                            Nuvora ran into an unexpected error while loading this page. You can try
                            again or inspect the exact error details below.
                        </p>
                    </div>

                    {/* Exact Error Details Box */}
                    <div className="mt-7 overflow-hidden rounded-2xl border border-rose-200 bg-rose-50/70">
                        <div className="flex items-center justify-between gap-2 border-b border-rose-200/80 bg-rose-100/70 px-4 py-2.5">
                            <span className="font-mono text-xs font-bold text-rose-800">
                                {isDev ? errorName : "Unexpected Error"}
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50 cursor-pointer"
                            >
                                {copied ? (
                                    <>
                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-3.5 w-3.5" />
                                        Copy error
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="p-4">
                            <p className="font-mono text-sm font-semibold break-words text-rose-900">
                                {isDev
                                    ? errorMessage
                                    : "Please try again in a moment. If this keeps happening, contact support@nuvora.dev."}
                            </p>

                            {errorDigest && (
                                <p className="mt-2 font-mono text-xs text-rose-700">
                                    Error Digest: <span className="font-bold">{errorDigest}</span>
                                </p>
                            )}

                            {isDev && errorStack && (
                                <details className="mt-3">
                                    <summary className="cursor-pointer text-xs font-semibold text-rose-700 hover:underline">
                                        Show stack trace
                                    </summary>
                                    <pre className="mt-2 max-h-56 overflow-auto rounded-xl bg-slate-950 p-3 font-mono text-[11px] leading-relaxed text-slate-200">
                                        {errorStack}
                                    </pre>
                                </details>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => reset()}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-hover cursor-pointer"
                        >
                            <RotateCcw className="h-4 w-4" />
                            Try Again
                        </button>
                        <Link
                            href="/"
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-slate-800 shadow-sm transition-colors hover:bg-slate-50"
                        >
                            <Home className="h-4 w-4" />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
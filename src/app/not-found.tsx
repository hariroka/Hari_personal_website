import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg-primary px-6 py-20 text-center">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-lg rounded-3xl border border-border-subtle bg-bg-secondary p-8 shadow-card sm:p-12">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-border-strong bg-accent-teal-soft font-mono text-sm font-bold text-accent-teal">
          {PERSONAL_INFO.initials}
        </div>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-teal">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Use the links below to return to {PERSONAL_INFO.shortName}&apos;s
          portfolio.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent-teal px-5 text-sm font-semibold text-[#0B1020] transition-opacity hover:opacity-90"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-subtle bg-bg-primary px-5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:text-accent-teal"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Contact Me
          </Link>
        </div>
      </div>
    </main>
  );
}

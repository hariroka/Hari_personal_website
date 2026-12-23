"use client";

import React from "react";
import {
  Award,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function EducationAndCerts() {
  return (
    <section
      id="certifications"
      className="section-padding border-t border-border-subtle"
    >
      <div className="container-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Education & Credentials"
            title="Certifications & Professional Development"
            description="Formal computer applications education complemented by ongoing training, technical certifications, and professional membership."
          />
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Education Card */}
          <FadeIn className="lg:col-span-4">
            <article className="surface-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-teal/10 blur-2xl"
                aria-hidden="true"
              />
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-accent-teal-soft text-accent-teal">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>

                <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-teal">
                  Education
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-text-primary">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-accent-blue">
                  {EDUCATION.institution}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-text-secondary">
                  <MapPin className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  <span>{EDUCATION.location}</span>
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="text-xs text-text-muted">Graduated</span>
                <span className="rounded-full border border-border-strong bg-accent-teal-soft px-3 py-1 font-mono text-xs font-semibold text-accent-teal">
                  {EDUCATION.year}
                </span>
              </div>
            </article>
          </FadeIn>

          {/* Certifications & Training Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {CERTIFICATIONS.map((cert, idx) => (
              <FadeIn key={cert.id} delay={idx * 0.04}>
                <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 transition-colors duration-300 hover:border-border-strong">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle",
                          cert.verifyUrl
                            ? "bg-accent-teal-soft text-accent-teal"
                            : "bg-accent-blue-soft text-accent-blue"
                        )}
                      >
                        {cert.verifyUrl ? (
                          <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
                        ) : (
                          <Award className="h-[18px] w-[18px]" aria-hidden="true" />
                        )}
                      </span>
                      <span className="rounded-full border border-border-subtle bg-bg-primary/70 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-semibold text-text-primary">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">
                      {cert.issuer}
                    </p>
                    {cert.location ? (
                      <p className="mt-1 text-xs text-text-muted">
                        {cert.location}
                      </p>
                    ) : null}
                  </div>

                  {cert.verifyUrl ? (
                    <div className="mt-4 border-t border-border-subtle pt-3">
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-teal transition-opacity hover:opacity-80"
                      >
                        <span>Verify Certificate</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

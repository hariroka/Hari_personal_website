"use client";

import React from "react";
import {
  BookOpen,
  CheckCircle2,
  Eye,
  Heart,
  Quote,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PHILOSOPHY_PRINCIPLES, PHILOSOPHY_QUOTE } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

const iconMap = {
  shield: ShieldCheck,
  check: CheckCircle2,
  book: BookOpen,
  users: Users,
  eye: Eye,
  heart: Heart,
};

export function Philosophy() {
  return (
    <section className="section-padding border-t border-border-subtle bg-bg-secondary/35">
      <div className="container-shell">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-gradient-to-br from-bg-secondary via-bg-secondary to-accent-teal/10 p-8 shadow-card sm:p-12">
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent-blue/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-strong bg-accent-teal-soft text-accent-teal">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-teal">
                Personal Working Philosophy
              </p>
              <blockquote className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-text-primary sm:text-3xl">
                &ldquo;{PHILOSOPHY_QUOTE}&rdquo;
              </blockquote>
            </div>

            <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PHILOSOPHY_PRINCIPLES.map((principle, idx) => {
                const Icon = iconMap[principle.icon];
                return (
                  <FadeIn key={principle.id} delay={idx * 0.04}>
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-border-subtle bg-bg-primary/65 p-5 backdrop-blur-sm">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-teal-soft text-accent-teal">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-text-primary">
                          {principle.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

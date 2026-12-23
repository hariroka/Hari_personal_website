"use client";

import React from "react";
import { Code2, Compass, ShieldCheck, TrendingUp } from "lucide-react";
import { ABOUT_CONTENT, EXPERIENCE_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { AnimatedCounter, FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  shield: ShieldCheck,
  code: Code2,
  compass: Compass,
  trending: TrendingUp,
};

const snapshotStats = [
  {
    value: PERSONAL_INFO.experienceYears,
    suffix: "+",
    label: "Years in QA Engineering",
  },
  {
    value: EXPERIENCE_ITEMS.length,
    suffix: "",
    label: "Career Roles Across 3 Regions",
  },
  {
    value: 3,
    suffix: "",
    label: "Core Industry Sectors",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section-padding border-t border-border-subtle bg-bg-secondary/35"
    >
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <FadeIn className="lg:col-span-6">
            <SectionHeading eyebrow="About Me" title={ABOUT_CONTENT.heading} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            {/* Verified factual snapshot */}
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {snapshotStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border-subtle bg-bg-secondary p-3.5 sm:p-4"
                >
                  <p className="text-2xl font-bold tracking-tight text-accent-teal sm:text-3xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-text-muted sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* 4 highlight areas */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:pt-8">
            {ABOUT_CONTENT.highlights.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <FadeIn key={item.title} delay={idx * 0.06}>
                  <article className="surface-card group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-accent-teal-soft text-accent-teal transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

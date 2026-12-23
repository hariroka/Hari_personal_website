"use client";

import React from "react";
import {
  AlertTriangle,
  Compass,
  Layers,
  Rocket,
  TrendingUp,
  Users,
} from "lucide-react";
import { LEADERSHIP_PILLARS } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  compass: Compass,
  alert: AlertTriangle,
  users: Users,
  rocket: Rocket,
  trending: TrendingUp,
  layers: Layers,
};

export function Leadership() {
  return (
    <section
      id="leadership"
      className="section-padding border-t border-border-subtle bg-bg-secondary/35"
    >
      <div className="container-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="QA Leadership & Engineering Approach"
            title="Leading Quality Beyond Test Execution."
            description="Effective QA leadership aligns product clarity, technical risk management, team enablement, and disciplined release validation."
          />
        </FadeIn>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP_PILLARS.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon];
            return (
              <FadeIn key={pillar.id} delay={idx * 0.05}>
                <article className="surface-card group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-accent-blue-soft text-accent-blue transition-colors group-hover:bg-accent-teal-soft group-hover:text-accent-teal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-text-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {pillar.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

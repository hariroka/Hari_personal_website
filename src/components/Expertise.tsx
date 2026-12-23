"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Cpu,
  GitBranch,
  Info,
  Shield,
  Sparkles,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  shield: Shield,
  cpu: Cpu,
  activity: Activity,
  git: GitBranch,
  sparkles: Sparkles,
};

export function Expertise() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    selectedId === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedId);

  return (
    <section id="expertise" className="section-padding border-t border-border-subtle">
      <div className="container-shell">
        <FadeIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technical Expertise"
            title="Full-Stack Quality Engineering Capabilities"
            description="Practical experience across manual and automated testing, API and performance validation, delivery workflows, and emerging AI-assisted QA exploration."
          />

          {/* Interactive filter pills */}
          <div
            role="tablist"
            aria-label="Filter technical expertise"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === "all"}
              onClick={() => setSelectedId("all")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                selectedId === "all"
                  ? "border-accent-teal bg-accent-teal-soft text-accent-teal"
                  : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary"
              )}
            >
              All ({SKILL_GROUPS.length})
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedId === group.id}
                onClick={() => setSelectedId(group.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedId === group.id
                    ? "border-accent-teal bg-accent-teal-soft text-accent-teal"
                    : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary"
                )}
              >
                {group.title.replace(" Quality Engineering", " QA")}
              </button>
            ))}
          </div>
        </FadeIn>

        <div
          className={cn(
            "mt-10 grid gap-5",
            selectedId === "all"
              ? "md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 max-w-3xl"
          )}
        >
          {visibleGroups.map((group, idx) => {
            const Icon = iconMap[group.icon];
            const isAI = group.id === "ai-qa";
            const spanWide = selectedId === "all" && isAI;

            return (
              <motion.article
                key={group.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                }}
                className={cn(
                  "surface-card flex h-full flex-col rounded-2xl p-6 transition-colors duration-300",
                  isAI
                    ? "border-dashed border-accent-blue/40 bg-gradient-to-br from-bg-secondary to-accent-blue/10"
                    : "hover:border-border-strong",
                  spanWide && "md:col-span-2 lg:col-span-2"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle",
                      isAI
                        ? "bg-accent-blue-soft text-accent-blue"
                        : "bg-accent-teal-soft text-accent-teal"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  {group.badge ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/35 bg-accent-blue-soft px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent-blue">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {group.badge}
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-text-muted">
                      {group.skills.length} skills
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-semibold text-text-primary">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {group.subtitle}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-xs font-medium",
                        isAI
                          ? "border-accent-blue/25 bg-bg-primary/70 text-text-primary"
                          : "border-border-subtle bg-bg-primary/75 text-text-secondary"
                      )}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                {group.note ? (
                  <p className="mt-5 flex items-start gap-2 rounded-xl border border-border-subtle bg-bg-primary/50 p-3 text-xs leading-relaxed text-text-muted">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-blue"
                      aria-hidden="true"
                    />
                    <span>{group.note}</span>
                  </p>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

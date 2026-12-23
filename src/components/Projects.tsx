"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  FolderGit2,
  Layers,
  Lock,
  Workflow,
  Zap,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

const categoryIconMap: Record<Exclude<ProjectCategory, "All">, React.ElementType> = {
  "Fintech & Remittance": Layers,
  "Enterprise & E-Discovery": Building2,
  "Energy & Risk Management": Zap,
  "Workflow & Automation": Workflow,
};

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const shouldReduceMotion = useReducedMotion();

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section-padding border-t border-border-subtle">
      <div className="container-shell">
        <FadeIn className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Project Portfolio"
            title="Selected Systems & Quality Initiatives"
            description="Products and automation efforts spanning fintech, digital remittance, enterprise e-discovery, and energy risk management."
          />

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-border-subtle bg-bg-secondary px-3.5 py-2 text-xs text-text-muted lg:self-auto">
            <Lock className="h-3.5 w-3.5 shrink-0 text-accent-teal" aria-hidden="true" />
            <span>Confidential details &amp; internal data omitted</span>
          </div>
        </FadeIn>

        {/* Category filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by industry and domain"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-[13px]",
                  isSelected
                    ? "border-accent-teal bg-accent-teal text-[#0B1020] font-semibold"
                    : "border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-strong hover:text-text-primary"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                    isSelected
                      ? "bg-[#0B1020]/15 text-[#0B1020]"
                      : "bg-bg-primary text-text-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = categoryIconMap[project.category] ?? FolderGit2;
              return (
                <motion.article
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="surface-card group flex h-full flex-col rounded-2xl p-6 transition-colors duration-300 hover:border-border-strong"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-accent-teal-soft text-accent-teal transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-border-subtle bg-bg-primary/70 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-text-muted">
                      {project.industry}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-text-primary">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-accent-blue">
                    {project.testingDomain}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border-subtle pt-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-bg-primary/65 px-2 py-0.5 text-[11px] font-medium text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

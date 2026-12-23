"use client";

import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-t border-border-subtle bg-bg-secondary/35"
    >
      <div className="container-shell">
        <FadeIn>
          <SectionHeading
            eyebrow="Professional Experience"
            title="9+ Years Leading Quality Across Global Teams"
            description="A continuous progression from software testing foundations to senior engineering, automation mentoring, and remote QA leadership across Australia, the United States, and Nepal."
          />
        </FadeIn>

        <div className="relative mt-12">
          {/* Vertical timeline rail */}
          <div
            className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-accent-teal via-border-subtle to-transparent md:left-6"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <li key={item.id} className="relative pl-12 md:pl-16">
                {/* Timeline node */}
                <span
                  className={cn(
                    "absolute left-4 top-7 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 md:left-6",
                    item.current
                      ? "border-accent-teal bg-bg-primary shadow-glow"
                      : "border-accent-blue/70 bg-bg-secondary"
                  )}
                  aria-hidden="true"
                >
                  {item.current ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" />
                  ) : null}
                </span>

                <FadeIn delay={Math.min(idx * 0.05, 0.25)}>
                  <article className="surface-card rounded-2xl p-6 transition-colors duration-300 hover:border-border-strong sm:p-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold tracking-tight text-text-primary">
                            {item.role}
                          </h3>
                          {item.current ? (
                            <span className="inline-flex items-center rounded-full border border-accent-teal/35 bg-accent-teal-soft px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent-teal">
                              Current
                            </span>
                          ) : null}
                          {item.workMode && !item.current ? (
                            <span className="inline-flex items-center rounded-full border border-accent-blue/35 bg-accent-blue-soft px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent-blue">
                              {item.workMode}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-accent-blue sm:text-base">
                          <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{item.company}</span>
                        </p>
                      </div>

                      <div className="flex flex-col gap-1.5 text-xs text-text-muted sm:items-end sm:text-[13px]">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-accent-teal" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="mt-5 grid gap-2.5 text-sm leading-relaxed text-text-secondary md:grid-cols-2 md:gap-x-6">
                      {item.responsibilities.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal/80"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Selected projects & technologies */}
                    {(item.projects?.length || item.technologies?.length) ? (
                      <div className="mt-5 flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                        {item.projects?.length ? (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                              Selected Projects:
                            </span>
                            {item.projects.map((project) => (
                              <span
                                key={project}
                                className="rounded-md border border-border-subtle bg-bg-primary/70 px-2 py-0.5 text-xs text-text-primary"
                              >
                                {project}
                              </span>
                            ))}
                          </div>
                        ) : null}

                        {item.technologies?.length ? (
                          <div className="flex flex-wrap gap-1.5">
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-accent-blue-soft px-2 py-0.5 font-mono text-[11px] text-accent-blue"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

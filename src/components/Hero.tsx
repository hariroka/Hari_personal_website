"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_HIGHLIGHTS, PERSONAL_INFO } from "@/data/portfolio";
import { AnimatedCounter } from "./MotionPrimitives";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36"
    >
      {/* Subtle grid + ambient glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent-teal/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[26rem] w-[26rem] rounded-full bg-accent-blue/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              {...itemMotion(0)}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary/80 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span
                className="h-2 w-2 rounded-full bg-accent-teal"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-teal sm:text-xs">
                {PERSONAL_INFO.heroLabel}
              </span>
            </motion.div>

            <motion.h1
              {...itemMotion(0.06)}
              className="text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl xl:text-[3.65rem]"
            >
              <span className="block">{PERSONAL_INFO.heroHeadlineLines[0]}</span>
              <span className="block">{PERSONAL_INFO.heroHeadlineLines[1]}</span>
              <span className="mt-1 block text-gradient">
                {PERSONAL_INFO.heroHeadlineLines[2]}
              </span>
            </motion.h1>

            <motion.p
              {...itemMotion(0.14)}
              className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            <motion.div
              {...itemMotion(0.2)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#experience"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent-teal px-5 text-sm font-semibold text-[#0B1020] shadow-glow transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>View My Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-bg-secondary px-5 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-elevated hover:text-accent-teal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-subtle bg-transparent px-4 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Quick metadata row */}
            <motion.div
              {...itemMotion(0.26)}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-subtle pt-6 text-sm text-text-secondary"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent-teal" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-teal"
              >
                <Mail className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-teal"
              >
                <Linkedin className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-teal"
              >
                <Facebook className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Profile Showcase Card */}
          <motion.div {...itemMotion(0.16)} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div
                className="pointer-events-none absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-accent-teal/25 via-transparent to-accent-blue/25 opacity-70 blur-sm"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary p-4 shadow-card sm:p-5">
                {/* Profile photo placeholder frame */}
                <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-bg-primary">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} — professional profile photo placeholder`}
                    className="aspect-[16/15] w-full object-cover"
                    width={480}
                    height={540}
                  />
                  <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-primary/85 px-2.5 py-1 text-[11px] font-medium text-accent-teal backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remote-Ready</span>
                  </div>
                </div>

                {/* Identity block */}
                <div className="mt-4 border-b border-border-subtle pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold tracking-tight text-text-primary sm:text-xl">
                        {PERSONAL_INFO.name}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                        {PERSONAL_INFO.title}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-blue-soft text-accent-blue">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Highlight pills */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {HERO_HIGHLIGHTS.map((highlight, index) => (
                    <div
                      key={highlight.label}
                      className="rounded-xl border border-border-subtle bg-bg-primary/70 p-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                        {highlight.label}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-text-primary sm:text-[13px]">
                        {index === 0 ? (
                          <>
                            <AnimatedCounter
                              target={PERSONAL_INFO.experienceYears}
                              suffix="+ Years"
                            />{" "}
                            Experience
                          </>
                        ) : (
                          highlight.value
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

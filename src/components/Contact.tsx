"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";
import { SectionHeading } from "./SectionHeading";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "";

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.subject.trim()) next.subject = "Please enter a subject.";
    if (values.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      values.subject.trim() || "Portfolio Inquiry"
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      setFeedback("");
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus("unconfigured");
      setFeedback(
        "Direct form submission requires a backend or email service endpoint (NEXT_PUBLIC_CONTACT_ENDPOINT). No message has been sent yet — you can open this inquiry in your email client below or email directly."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setFeedback("Thank you for reaching out. Your message has been sent.");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send your message through the configured endpoint right now. Please use your email client or email directly."
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="section-padding border-t border-border-subtle">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct contact info */}
          <FadeIn className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title="Let's Build Better Software Together."
              description="I'm always interested in connecting with technology professionals, engineering leaders, and organisations looking to improve their software quality and testing practices."
            />

            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="surface-card flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex min-w-0 items-center gap-3 transition-colors hover:text-accent-teal"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-teal-soft text-accent-teal">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-text-primary">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-primary text-text-secondary transition-colors hover:border-border-strong hover:text-accent-teal"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-accent-teal" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={PERSONAL_INFO.phoneHref}
                className="surface-card flex items-center gap-3 rounded-xl p-4 transition-colors hover:border-border-strong"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-blue-soft text-accent-blue">
                  <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-text-primary">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="surface-card flex items-center gap-3 rounded-xl p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-teal-soft text-accent-teal">
                  <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                    Location
                  </p>
                  <p className="text-sm font-medium text-text-primary">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent-teal px-4 text-sm font-semibold text-[#0B1020] transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:text-accent-teal"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:text-accent-teal"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Facebook
                <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border-subtle bg-bg-secondary px-4 text-sm font-medium text-text-primary transition-colors hover:border-border-strong hover:text-accent-teal"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </FadeIn>

          {/* Right: Contact Form */}
          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                <h3 className="text-lg font-semibold text-text-primary">
                  Send a Message
                </h3>
                {!CONTACT_ENDPOINT ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/35 bg-accent-blue-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent-blue">
                    Integration Pending
                  </span>
                ) : null}
              </div>

              {!CONTACT_ENDPOINT ? (
                <p className="mt-4 flex items-start gap-2 rounded-xl border border-border-subtle bg-bg-primary/70 p-3 text-xs leading-relaxed text-text-secondary">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                    aria-hidden="true"
                  />
                  <span>
                    Form delivery requires configuring{" "}
                    <code className="rounded bg-bg-elevated px-1 py-0.5 font-mono text-[11px] text-accent-teal">
                      NEXT_PUBLIC_CONTACT_ENDPOINT
                    </code>{" "}
                    (e.g., Formspree or an API route). Submitting this form will
                    validate your inputs and provide a pre-filled email draft
                    without showing a false confirmation.
                  </span>
                </p>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your full name"
                      className="h-11 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25"
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@company.com"
                      className="h-11 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25"
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-text-secondary"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, subject: e.target.value }));
                      if (errors.subject) setErrors((er) => ({ ...er, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    placeholder="QA Leadership opportunity, automation consulting, etc."
                    className="h-11 w-full rounded-lg border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25"
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-[0.08em] text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="Share a brief overview of your role, project, or quality engineering goals..."
                    className="w-full resize-y rounded-lg border border-border-subtle bg-bg-primary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/25"
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent-teal px-6 text-sm font-semibold text-[#0B1020] transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === "submitting"
                        ? "Sending..."
                        : CONTACT_ENDPOINT
                          ? "Send Message"
                          : "Validate & Draft Email"}
                    </span>
                  </button>
                </div>

                {feedback ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={
                      status === "success"
                        ? "flex flex-col gap-2 rounded-xl border border-accent-teal/40 bg-accent-teal-soft p-4 text-sm text-text-primary"
                        : status === "unconfigured"
                          ? "flex flex-col gap-3 rounded-xl border border-accent-blue/40 bg-accent-blue-soft p-4 text-sm text-text-primary"
                          : "flex flex-col gap-2 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-text-primary"
                    }
                  >
                    <div className="flex items-start gap-2.5">
                      {status === "success" ? (
                        <CheckCircle2
                          className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-teal"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-blue"
                          aria-hidden="true"
                        />
                      )}
                      <p className="leading-relaxed">{feedback}</p>
                    </div>
                    {status === "unconfigured" || status === "error" ? (
                      <div className="pl-7">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 font-semibold text-accent-teal underline-offset-4 hover:underline"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open Pre-filled Draft in Email Client</span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { Facebook, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60">
      <div className="container-shell py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5 text-text-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-strong bg-accent-teal-soft font-mono text-xs font-bold text-accent-teal">
                {PERSONAL_INFO.initials}
              </span>
              <span className="text-base font-bold tracking-[0.06em]">
                HARI ROKA<span className="text-accent-teal">.</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-text-secondary">
              {PERSONAL_INFO.footerTagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-text-secondary transition-colors hover:text-accent-teal sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-teal"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-teal"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-teal"
            >
              <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

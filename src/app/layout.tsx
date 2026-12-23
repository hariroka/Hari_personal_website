import type { Metadata, Viewport } from "next";
import { PERSONAL_INFO } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionRoot } from "@/components/MotionRoot";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B1020" },
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: `${PERSONAL_INFO.name} — QA Test Lead & Quality Engineering Specialist`,
    template: `%s | ${PERSONAL_INFO.shortName}`,
  },
  description: PERSONAL_INFO.supportingDescription,
  keywords: [
    "Hari Bahadur Roka",
    "Hari Roka",
    "QA Test Lead",
    "Senior QA Engineer",
    "Quality Engineering",
    "Test Automation",
    "Playwright",
    "Cypress",
    "Selenium",
    "API Testing",
    "JMeter",
    "Fintech QA",
    "Remote QA Lead",
    "Lalitpur Nepal",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.linkedinUrl }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${PERSONAL_INFO.name} — QA Test Lead & Automation Specialist`,
    description:
      "Building Quality. Driving Confidence. Delivering Better Software. 9+ years of experience across fintech, e-discovery, energy risk management, and test automation.",
    siteName: `${PERSONAL_INFO.shortName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — QA Test Lead & Automation Specialist`,
    description:
      "9+ years in Software Quality Engineering across QA leadership, Playwright automation, API & performance testing, and remote delivery.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem('hr-portfolio-theme');
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    if (stored === 'light' || stored === 'dark') {
      root.classList.add(stored);
    } else {
      root.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  jobTitle: "Quality Assurance Test Lead",
  description: PERSONAL_INFO.supportingDescription,
  email: `mailto:${PERSONAL_INFO.email}`,
  telephone: PERSONAL_INFO.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lalitpur",
    addressCountry: "NP",
  },
  sameAs: [PERSONAL_INFO.linkedinUrl, PERSONAL_INFO.facebookUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        <ThemeProvider>
          <MotionRoot>{children}</MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}

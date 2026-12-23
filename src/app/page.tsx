import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Leadership } from "@/components/Leadership";
import { EducationAndCerts } from "@/components/EducationAndCerts";
import { Philosophy } from "@/components/Philosophy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Leadership />
        <EducationAndCerts />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

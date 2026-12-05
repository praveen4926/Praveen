import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";

import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { Achievements, Certifications } from "@/components/portfolio/credentials";
import { BackToTop, Footer } from "@/components/portfolio/footer";
import { Hero } from "@/components/portfolio/hero";
import { Navbar, ScrollProgress } from "@/components/portfolio/navbar";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";
import { Education, Experience } from "@/components/portfolio/timeline";
import { profile, seo } from "@/content/portfolio";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  description: seo.description,
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.college },
  knowsAbout: ["Java", "Python", "Spring Boot", "REST APIs", "Backend Development", "Database Management"],
  sameAs: [profile.linkedinUrl, profile.githubUrl].filter((url): url is string => url !== null),
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { name: "keywords", content: seo.keywords },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(person) }],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div
        aria-hidden="true"
        className="page-loader pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-background"
      >
        <span className="font-display text-4xl font-bold">
          <span className="text-gradient">PK</span>
          <span className="text-muted-foreground">.dev</span>
        </span>
      </div>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}

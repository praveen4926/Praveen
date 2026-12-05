import { Download, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  label,
  title,
  children,
  className,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-20 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <p className="font-mono text-xs tracking-[0.25em] text-cyan">
            <span aria-hidden="true">{"// "}</span>
            {label}
          </p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-bold sm:text-5xl">
            {title}
          </h2>
          <motion.div
            aria-hidden="true"
            className="mt-5 h-1 w-20 origin-left rounded-full bg-linear-to-r from-primary to-cyan"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** A link that turns into a switched-off control with a tooltip when it has no address. */
export function MaybeLink({
  href,
  missingNote,
  className,
  children,
  download,
  newTab = true,
  label,
}: {
  href: string | null;
  missingNote: string;
  className?: string;
  children: ReactNode;
  download?: boolean;
  newTab?: boolean;
  label?: string;
}) {
  if (href) {
    return (
      <a
        href={href}
        className={className}
        aria-label={label}
        {...(download ? { download: true } : {})}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-disabled="true"
          aria-label={label ? `${label} (${missingNote})` : undefined}
          onClick={(event) => event.preventDefault()}
          className={className}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{missingNote}</TooltipContent>
    </Tooltip>
  );
}

export function ResumeButton({ className, short }: { className?: string; short?: boolean }) {
  return (
    <MaybeLink
      href={profile.resumeUrl}
      missingNote="Resume not added yet"
      {...(className ? { className } : {})}
      download
    >
      <Download aria-hidden="true" className="size-4" />
      {short ? "Resume" : "Download Resume"}
    </MaybeLink>
  );
}

const socialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-foreground/15 bg-card/40 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:text-cyan aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:translate-y-0 aria-disabled:hover:border-foreground/15 aria-disabled:hover:text-muted-foreground";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <MaybeLink
        href={profile.githubUrl}
        missingNote="GitHub link not added yet"
        label="GitHub profile"
        className={socialClass}
      >
        <TechIcon name="GitHub" />
      </MaybeLink>
      <MaybeLink
        href={profile.linkedinUrl}
        missingNote="LinkedIn link not added yet"
        label="LinkedIn profile"
        className={socialClass}
      >
        <Linkedin aria-hidden="true" className="size-5" />
      </MaybeLink>
      <a href={`mailto:${profile.email}`} aria-label="Send an email" className={socialClass}>
        <Mail aria-hidden="true" className="size-5" />
      </a>
    </div>
  );
}

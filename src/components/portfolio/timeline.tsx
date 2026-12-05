import { Briefcase, CalendarDays, ChevronDown, Clock, GraduationCap } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { useRef, useState, type ReactNode } from "react";

import { education, experience } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Section } from "./shared";
import { TechIcon } from "./tech-icon";

function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  return (
    <ol ref={ref} className="relative space-y-8 pl-12 sm:pl-16">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.05rem] w-px bg-foreground/10 sm:left-[1.55rem]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: scrollYProgress }}
        className="absolute top-2 bottom-2 left-[1.05rem] w-px origin-top bg-linear-to-b from-primary via-cyan to-violet shadow-[0_0_12px_var(--cyan)] sm:left-[1.55rem]"
      />
      {children}
    </ol>
  );
}

function TimelineItem({ icon, index, children }: { icon: ReactNode; index: number; children: ReactNode }) {
  return (
    <motion.li
      className="relative"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        aria-hidden="true"
        className="absolute top-5 -left-12 flex size-9 items-center justify-center rounded-full border border-cyan/50 bg-background text-cyan shadow-[0_0_18px_-4px_var(--cyan)] sm:-left-16 sm:size-12"
      >
        {icon}
      </span>
      {children}
    </motion.li>
  );
}

export function Education() {
  return (
    <Section id="education" label="ACADEMIC JOURNEY" title="My Education">
      <Timeline>
        {education.map((item, i) => (
          <TimelineItem key={item.degree} index={i} icon={<GraduationCap className="size-4 sm:size-5" />}>
            <article className="glass glow-hover rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-xs",
                    item.status === "Pursuing" ? "bg-cyan/15 text-cyan" : "bg-success/15 text-success",
                  )}
                >
                  {item.status}
                </span>
                {item.duration && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                    <CalendarDays aria-hidden="true" className="size-3.5" />
                    {item.duration}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{item.degree}</h3>
              <p className="mt-1 text-muted-foreground">{item.institution}</p>
              {item.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              )}
              <p className="mt-4 text-sm text-muted-foreground">
                Academic performance:{" "}
                <span className="font-display text-lg font-semibold text-foreground">{item.performance}</span>
              </p>
            </article>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="experience" label="PROFESSIONAL JOURNEY" title="Internship Experience" className="bg-surface/60">
      <Timeline>
        {experience.map((item, i) => {
          const expanded = open === i;
          return (
            <TimelineItem key={item.role} index={i} icon={<Briefcase className="size-4 sm:size-5" />}>
              <article className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-cyan/50 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" className="size-3.5" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-cyan">
                    <Clock aria-hidden="true" className="size-3.5" />
                    {item.length}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{item.role}</h3>
                <p className="mt-1 text-muted-foreground">{item.organization}</p>

                <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
                  {item.tech.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 font-mono text-xs text-foreground transition-all duration-300 hover:scale-105 hover:border-cyan hover:text-cyan"
                    >
                      <TechIcon name={tech} className="size-3.5" />
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`experience-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan"
                >
                  {expanded ? "Hide details" : "Show details"}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`experience-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2.5 pt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </TimelineItem>
          );
        })}
      </Timeline>
    </Section>
  );
}

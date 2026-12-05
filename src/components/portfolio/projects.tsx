import { CheckCircle2, ExternalLink, Info, Maximize2 } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/content/portfolio";

import { MaybeLink, Reveal, Section } from "./shared";
import { TechIcon } from "./tech-icon";

function ApiWatchPreview() {
  const rows = [
    { name: "/api/users", ms: "120 ms", up: true },
    { name: "/api/orders", ms: "245 ms", up: true },
    { name: "/api/payments", ms: "—", up: false },
  ];
  return (
    <div className="flex h-full flex-col gap-2.5 bg-background p-4 font-mono text-[10px] text-muted-foreground">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-foreground">APIWatch</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-success" /> monitoring
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Health", "Good", "text-success"],
          ["Status", "2 up · 1 down", "text-foreground"],
          ["Response", "182 ms", "text-cyan"],
        ].map(([label, value, tone]) => (
          <div key={label} className="rounded-lg border border-foreground/10 bg-card/60 p-2">
            <p>{label}</p>
            <p className={`mt-1 text-xs font-semibold ${tone ?? ""}`}>{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-foreground/10 bg-card/60 p-2">
        <p>Response time</p>
        <svg viewBox="0 0 200 44" className="mt-1 h-10 w-full" preserveAspectRatio="none">
          <polyline
            points="0,30 20,24 40,28 60,14 80,20 100,10 120,22 140,16 160,26 180,12 200,18"
            fill="none"
            stroke="var(--cyan)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="flex-1 rounded-lg border border-foreground/10 bg-card/60 p-2">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center justify-between py-1">
            <span className="flex items-center gap-1.5 text-foreground">
              <span className={`size-1.5 rounded-full ${row.up ? "bg-success" : "bg-destructive"}`} />
              {row.name}
            </span>
            <span>{row.ms}</span>
            <span className={row.up ? "text-success" : "text-destructive"}>{row.up ? "UP" : "DOWN"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudentPreview() {
  const rows = [
    ["101", "Student A", "86", "A"],
    ["102", "Student B", "74", "B"],
    ["103", "Student C", "91", "A+"],
    ["104", "Student D", "62", "C"],
  ];
  return (
    <div className="flex h-full flex-col gap-2.5 bg-background p-4 font-mono text-[10px] text-muted-foreground">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-foreground">Student Results</span>
        <span>records.txt</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Records", "4"],
          ["Average", "78.2"],
          ["Top grade", "A+"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-foreground/10 bg-card/60 p-2">
            <p>{label}</p>
            <p className="mt-1 text-xs font-semibold text-violet">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-lg border border-foreground/10 bg-card/60 p-2">
        <div className="grid grid-cols-[2rem_1fr_2.5rem_2rem] border-b border-foreground/10 pb-1 text-foreground">
          <span>ID</span>
          <span>Name</span>
          <span>Marks</span>
          <span>Grade</span>
        </div>
        {rows.map((row) => (
          <div key={row[0]} className="grid grid-cols-[2rem_1fr_2.5rem_2rem] py-1">
            <span>{row[0]}</span>
            <span>{row[1]}</span>
            <span>{row[2]}</span>
            <span className="font-semibold text-cyan">{row[3]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.screenshotUrl) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        className="size-full object-cover"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Illustrative concept preview for ${project.title}. ${project.previewNote}.`}
      className="size-full"
    >
      <div aria-hidden="true" className="size-full">
        {project.id === "apiwatch" ? <ApiWatchPreview /> : <StudentPreview />}
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <MaybeLink href={project.repoUrl} missingNote="Repository link not added yet" className="btn-outline">
        <TechIcon name="GitHub" className="size-4" />
        GitHub Repository
      </MaybeLink>
      {project.hasDemo && (
        <MaybeLink href={project.demoUrl} missingNote="Live demo link not added yet" className="btn-outline">
          <ExternalLink aria-hidden="true" className="size-4" />
          Live Demo
        </MaybeLink>
      )}
    </>
  );
}

function TechBadges({ tech }: { tech: string[] }) {
  return (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-2">
      {tech.map((name) => (
        <li
          key={name}
          className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan transition-transform duration-300 hover:scale-105"
        >
          <TechIcon name={name} className="size-3.5" />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = projects.find((p) => p.id === openId);

  return (
    <Section id="projects" label="MY WORK" title="Featured Projects" className="bg-surface/60">
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.12} className="h-full">
            <article className="group h-full rounded-3xl bg-linear-to-br from-primary/50 via-cyan/25 to-violet/50 p-px transition-shadow duration-300 hover:shadow-[var(--shadow-glow)]">
              <div className="flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-3xl)-1px)] bg-background">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-foreground/10">
                  <div className="size-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectVisual project={project} />
                  </div>
                  {!project.screenshotUrl && (
                    <p className="absolute right-3 bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-background/90 px-2.5 py-1.5 font-mono text-[11px] text-gold">
                      <Info aria-hidden="true" className="size-3.5 shrink-0" />
                      {project.previewNote}
                    </p>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-xs text-muted-foreground">
                    <span className="text-cyan">Project {project.number}</span> · {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-5">
                    <TechBadges tech={project.tech} />
                  </div>
                  <ul className="mt-5 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    {project.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    <button type="button" className="btn-brand" onClick={() => setOpenId(project.id)}>
                      <Maximize2 aria-hidden="true" className="size-4" />
                      View Project Details
                    </button>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Dialog open={active !== undefined} onOpenChange={(open) => !open && setOpenId(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-foreground/15 bg-popover">
          {active && (
            <>
              <DialogHeader>
                <p className="font-mono text-xs text-cyan">
                  Project {active.number} · {active.category}
                </p>
                <DialogTitle className="font-display text-2xl">{active.title}</DialogTitle>
                <DialogDescription className="leading-relaxed">{active.description}</DialogDescription>
              </DialogHeader>
              <TechBadges tech={active.tech} />
              <div>
                <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Key features</h4>
                <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  {active.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-foreground/10 bg-foreground/5 p-4">
                <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Outcome</h4>
                <p className="mt-2 text-sm leading-relaxed">{active.outcome}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ProjectLinks project={active} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

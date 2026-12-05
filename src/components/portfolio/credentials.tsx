import { Award, Code2, ExternalLink, Presentation, Trophy } from "lucide-react";

import { achievements, certifications } from "@/content/portfolio";

import { Reveal, Section } from "./shared";
import { TechIcon } from "./tech-icon";

export function Certifications() {
  return (
    <Section id="certifications" label="CONTINUOUS LEARNING" title="Certifications & Training">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certifications.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <article className="glass glow-hover flex h-full gap-5 rounded-2xl p-6 sm:p-7">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-violet/20 text-cyan">
                  <TechIcon name={item.organization} className="size-7" />
                </span>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    {item.organization}
                    <span className="inline-flex items-center gap-1 rounded-full bg-foreground/10 px-2 py-0.5 text-foreground">
                      <Award aria-hidden="true" className="size-3" />
                      {item.kind}
                    </span>
                  </p>
                  <h3 className="mt-2 text-lg leading-snug font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-cyan">{item.category}</p>
                  {item.topics.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      {item.topics.map((topic) => (
                        <li key={topic} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-cyan" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline mt-4"
                    >
                      <ExternalLink aria-hidden="true" className="size-4" />
                      View Credential
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const icons = { trophy: Trophy, code: Code2, presentation: Presentation };

export function Achievements() {
  return (
    <Section id="achievements" label="BEYOND ACADEMICS" title="Achievements & Activities" className="bg-surface/60">
      <ul className="grid gap-5 md:grid-cols-3">
        {achievements.map((item, i) => {
          const Icon = icons[item.icon];
          const gold = item.icon === "trophy";
          return (
            <li key={item.title}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className="glass glow-hover relative h-full overflow-hidden rounded-2xl p-7">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 bg-linear-to-r ${gold ? "from-gold to-transparent" : "from-primary to-transparent"}`}
                  />
                  <span
                    className={`flex size-12 items-center justify-center rounded-xl ${gold ? "bg-gold/15 text-gold" : "bg-primary/15 text-cyan"}`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

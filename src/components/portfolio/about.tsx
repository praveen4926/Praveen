import { Database, Puzzle, Rocket, Server } from "lucide-react";

import { aboutParagraphs, highlights, profile } from "@/content/portfolio";

import { Reveal, Section } from "./shared";

const icons = { server: Server, database: Database, puzzle: Puzzle, rocket: Rocket };

function CodeCard() {
  const K = ({ children }: { children: string }) => <span className="text-cyan">{children}</span>;
  const S = ({ children }: { children: string }) => (
    <span className="text-success">"{children}"</span>
  );
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-foreground/10 px-4 py-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-destructive/80" />
        <span aria-hidden="true" className="size-3 rounded-full bg-gold/80" />
        <span aria-hidden="true" className="size-3 rounded-full bg-success/80" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">developer.js</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-foreground">
        <code>
          <span className="text-violet">const</span> developer = {"{"}
          {"\n  "}
          <K>name</K>: <S>{profile.name}</S>,{"\n  "}
          <K>education</K>: <S>B.Tech Information Technology</S>,{"\n  "}
          <K>languages</K>: [<S>Java</S>, <S>Python</S>],{"\n  "}
          <K>interests</K>: [{"\n    "}
          <S>Backend Development</S>,{"\n    "}
          <S>REST APIs</S>,{"\n    "}
          <S>Database Management</S>
          {"\n  "}],{"\n  "}
          <K>graduation</K>: <span className="text-gold">{String(profile.graduationYear)}</span>,
          {"\n  "}
          <K>seeking</K>: <S>Entry-Level Software Developer Role</S>
          {"\n"}
          {"};"}
        </code>
      </pre>
    </div>
  );
}

export function About() {
  return (
    <Section id="about" label="GET TO KNOW ME" title="About Me" className="bg-surface/60">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Reveal className="min-w-0 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {aboutParagraphs.map((paragraph, i) => (
            <p key={paragraph} className={i === 0 ? "text-foreground" : undefined}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.15} className="min-w-0">
          <CodeCard />
        </Reveal>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="glass glow-hover h-full rounded-2xl p-6">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-primary/25 to-cyan/25 text-cyan">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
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

import { ArrowDown, ArrowRight, Mail, Pause, Play } from "lucide-react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { heroTech, profile, stats } from "@/content/portfolio";

import { ResumeButton, SocialLinks } from "./shared";
import { TechIcon } from "./tech-icon";

function TypedRoles() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const first = profile.roles[0] ?? "";
  const stopped = paused || reduce === true;

  useEffect(() => {
    if (stopped) return;
    const full = profile.roles[index % profile.roles.length] ?? "";
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1700;
    const timer = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % profile.roles.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, index, stopped]);

  const shown = reduce ? first : text;

  return (
    <div className="mt-5 flex min-h-9 items-center gap-3">
      <p className="font-mono text-base text-cyan sm:text-xl">
        <span aria-hidden="true" className="text-muted-foreground">
          {"> "}
        </span>
        <span className="sr-only">{profile.roles.join(", ")}</span>
        <span aria-hidden="true">{shown}</span>
        <span aria-hidden="true" className="animate-caret ml-0.5 inline-block h-5 w-0.5 translate-y-1 bg-cyan" />
      </p>
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume typing animation" : "Pause typing animation"}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
        >
          {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
        </button>
      )}
    </div>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} aria-hidden="true">
      {shown}
    </span>
  );
}

const techPositions = [
  "left-1/2 -top-6 -translate-x-1/2",
  "-right-4 top-[22%] sm:-right-8",
  "right-[4%] -bottom-4",
  "left-[4%] -bottom-4",
  "-left-4 top-[22%] sm:-left-8",
];

const particles = [
  "left-[8%] top-[18%]",
  "left-[22%] top-[72%]",
  "left-[38%] top-[12%]",
  "left-[52%] top-[84%]",
  "left-[66%] top-[20%]",
  "left-[78%] top-[66%]",
  "left-[90%] top-[34%]",
  "left-[14%] top-[46%]",
];

function Portrait() {
  return (
    <div className="relative mx-auto size-60 sm:size-80 lg:size-[22rem]">
      <div
        aria-hidden="true"
        className="animate-spin-slow absolute -inset-6 rounded-full border border-dashed border-cyan/30 sm:-inset-10"
      />
      <div
        aria-hidden="true"
        className="animate-spin-slow absolute inset-0 rounded-full bg-conic from-primary via-cyan to-violet opacity-90 blur-[2px]"
      />
      <div className="absolute inset-1.5 overflow-hidden rounded-full bg-surface">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            width={900}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${profile.name} initials`}
            className="flex size-full items-center justify-center"
          >
            <span className="text-gradient font-display text-7xl font-bold sm:text-8xl">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
      <ul aria-label="Core technologies" className="contents">
        {heroTech.map((name, i) => (
          <li key={name} className={`absolute ${techPositions[i] ?? ""}`}>
            <Tooltip>
              <TooltipTrigger asChild>
                <span
                  tabIndex={0}
                  aria-label={name}
                  style={{ animationDelay: `${i * 0.8}s` }}
                  className="glass animate-float flex size-12 items-center justify-center rounded-2xl text-cyan transition-transform duration-300 hover:scale-110 sm:size-14"
                >
                  <TechIcon name={name} className="size-6" />
                </span>
              </TooltipTrigger>
              <TooltipContent>{name}</TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div style={{ y: gridY }} className="bg-grid absolute inset-0" />
        <motion.div style={{ y: blobY }} className="absolute inset-0">
          <div className="animate-blob absolute -left-24 top-10 size-[26rem] rounded-full bg-primary/25 blur-[110px]" />
          <div
            className="animate-blob absolute -right-20 top-1/3 size-[24rem] rounded-full bg-cyan/20 blur-[110px]"
            style={{ animationDelay: "-6s" }}
          />
          <div
            className="animate-blob absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-violet/15 blur-[110px]"
            style={{ animationDelay: "-12s" }}
          />
        </motion.div>
        {particles.map((pos, i) => (
          <span
            key={pos}
            className={`animate-float absolute hidden size-1 rounded-full bg-cyan/60 sm:block ${pos}`}
            style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${6 + (i % 4)}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.55 } } }}
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 font-mono text-xs text-cyan"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
            Hello World, I'm
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>
          <motion.div variants={item}>
            <TypedRoles />
          </motion.div>
          <motion.p variants={item} className="mt-6 text-lg font-medium text-foreground sm:text-xl">
            {profile.tagline}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {profile.intro}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-brand">
              Explore My Projects
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <ResumeButton className="btn-outline" />
            <a href="#contact" className="btn-outline">
              <Mail aria-hidden="true" className="size-4" />
              Contact Me
            </a>
          </motion.div>
          <motion.div variants={item}>
            <SocialLinks className="mt-8" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-first py-8 lg:order-none"
        >
          <Portrait />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-14 w-full max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass glow-hover flex flex-col-reverse rounded-2xl p-5"
            >
              <dt className="mt-1 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                <span className="sr-only">{stat.value}</span>
                <Counter value={stat.value} />
              </dd>
            </motion.div>
          ))}
        </dl>
        <a
          href="#about"
          className="mx-auto mt-10 flex w-fit flex-col items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-cyan"
        >
          Scroll down
          <ArrowDown aria-hidden="true" className="animate-float size-4" />
        </a>
      </div>
    </section>
  );
}

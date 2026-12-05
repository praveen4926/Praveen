import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { skillCategories } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, Section } from "./shared";
import { TechIcon } from "./tech-icon";

const spans: Record<string, string> = {
  fundamentals: "lg:col-span-2",
  frameworks: "lg:col-span-2",
};

export function Skills() {
  const [filter, setFilter] = useState("all");
  const filters = [{ id: "all", name: "All" }, ...skillCategories];
  const selected = skillCategories.find((c) => c.id === filter);

  return (
    <Section id="skills" label="MY TECH STACK" title="Skills & Technologies">
      <Reveal>
        <div role="group" aria-label="Filter skills by category" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                filter === f.id
                  ? "border-transparent bg-linear-to-r from-primary to-cyan text-primary-foreground shadow-[var(--shadow-glow)]"
                  : "border-foreground/15 text-muted-foreground hover:border-cyan hover:text-cyan",
              )}
            >
              {f.name}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 min-h-64">
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.ul
              key={selected.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            >
              {selected.items.map((skill, i) => (
                <motion.li
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="glass glow-hover group flex flex-col items-center gap-4 rounded-2xl p-6 text-center"
                >
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-cyan/20 text-cyan transition-transform duration-300 group-hover:scale-110">
                    <TechIcon name={skill} className="size-7" />
                  </span>
                  <span className="text-sm font-medium">{skill}</span>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              key="all"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {skillCategories.map((category, i) => (
                <motion.article
                  key={category.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className={cn("glass glow-hover rounded-2xl p-6", spans[category.id])}
                >
                  <h3 className="font-mono text-xs tracking-widest text-cyan uppercase">{category.name}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="group inline-flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/5 px-3 py-2 text-sm transition-all duration-300 hover:scale-105 hover:border-cyan"
                      >
                        <TechIcon
                          name={skill}
                          className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-cyan"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

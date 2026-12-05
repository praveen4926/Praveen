import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { navLinks, profile } from "@/content/portfolio";

import { Logo } from "./navbar";
import { SocialLinks } from "./shared";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          className="btn-brand fixed right-5 bottom-5 z-40 !size-12 !p-0"
        >
          <ArrowUp aria-hidden="true" className="size-5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_auto]">
        <div>
          <Logo className="text-2xl" />
          <p className="mt-4 font-semibold">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.title}</p>
          <p className="mt-4 text-sm text-muted-foreground">Designed with passion. Built with purpose.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-mono text-xs tracking-widest text-cyan uppercase">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-muted-foreground transition-colors hover:text-cyan">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-5 md:items-end">
          <SocialLinks />
          <a href="#home" className="btn-outline w-fit">
            <ArrowUp aria-hidden="true" className="size-4" />
            Back to top
          </a>
        </div>
      </div>
      <p className="border-t border-foreground/10 px-5 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}

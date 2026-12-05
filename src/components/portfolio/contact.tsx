import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, Linkedin, Loader2, Mail, Phone, Send, User } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { contactMessage, profile } from "@/content/portfolio";
import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

import { MaybeLink, Reveal, Section } from "./shared";
import { TechIcon } from "./tech-icon";

type Fields = { name: string; email: string; subject: string; message: string; website: string };
const empty: Fields = { name: "", email: "", subject: "", message: "", website: "" };

const inputClass =
  "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-cyan focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--cyan)_18%,transparent)] focus:outline-hidden aria-invalid:border-destructive";

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
      <span className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-primary/20 to-cyan/20 text-cyan">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-xs text-muted-foreground">{label}</p>
        <div className="mt-0.5 font-medium break-words">{children}</div>
      </div>
    </li>
  );
}

export function Contact() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const send = useServerFn(sendContactMessage);

  const mutation = useMutation({
    mutationFn: (input: Fields) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        setFailed(false);
        setValues(empty);
        toast.success("Message sent", { description: "Thank you — I'll get back to you soon." });
      } else {
        setFailed(true);
        toast.error("Your message could not be sent", { description: "Please email me directly instead." });
      }
    },
    onError: () => {
      setFailed(true);
      toast.error("Your message could not be sent", { description: "Please email me directly instead." });
    },
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in empty) {
          const field = key as keyof Fields;
          next[field] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(values);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email address copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy — please copy the address manually");
    }
  };

  const field = (name: "name" | "email" | "subject", label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        className={inputClass}
      />
      {errors[name] && (
        <p id={`contact-${name}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <Section id="contact" label="LET'S CONNECT" title="Let's Build Something Together">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="leading-relaxed text-muted-foreground sm:text-lg">{contactMessage}</p>
          <ul className="glass mt-8 space-y-5 rounded-2xl p-6 sm:p-7">
            <InfoRow icon={<User aria-hidden="true" className="size-5" />} label="Name">
              {profile.name}
            </InfoRow>
            <InfoRow icon={<Mail aria-hidden="true" className="size-5" />} label="Email">
              <div className="flex flex-wrap items-center gap-2">
                <a href={`mailto:${profile.email}`} className="transition-colors hover:text-cyan">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-foreground/15 text-muted-foreground transition-colors hover:border-cyan hover:text-cyan"
                >
                  {copied ? (
                    <Check aria-hidden="true" className="size-4 text-success" />
                  ) : (
                    <Copy aria-hidden="true" className="size-4" />
                  )}
                </button>
              </div>
            </InfoRow>
            <InfoRow icon={<Phone aria-hidden="true" className="size-5" />} label="Phone">
              <a href={profile.phoneHref} className="transition-colors hover:text-cyan">
                {profile.phone}
              </a>
            </InfoRow>
            <InfoRow icon={<Linkedin aria-hidden="true" className="size-5" />} label="LinkedIn">
              <MaybeLink
                href={profile.linkedinUrl}
                missingNote="LinkedIn link not added yet"
                className="text-left transition-colors hover:text-cyan aria-disabled:cursor-not-allowed aria-disabled:text-muted-foreground"
              >
                {profile.linkedinUrl ? "View LinkedIn profile" : "Not added yet"}
              </MaybeLink>
            </InfoRow>
            <InfoRow icon={<TechIcon name="GitHub" />} label="GitHub">
              <MaybeLink
                href={profile.githubUrl}
                missingNote="GitHub link not added yet"
                className="text-left transition-colors hover:text-cyan aria-disabled:cursor-not-allowed aria-disabled:text-muted-foreground"
              >
                {profile.githubUrl ? profile.githubUrl.replace("https://", "") : "Not added yet"}
              </MaybeLink>
            </InfoRow>
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-2xl p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {field("name", "Full Name", "text", "name")}
              {field("email", "Email Address", "email", "email")}
            </div>
            {field("subject", "Subject", "text", "off")}
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${inputClass} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-sm text-destructive">
                  {errors.message}
                </p>
              )}
            </div>
            {/* Honeypot: hidden from people and assistive tech; only automated senders fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
              />
            </div>
            <button type="submit" disabled={mutation.isPending} className="btn-brand w-full sm:w-auto">
              {mutation.isPending ? (
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              ) : (
                <Send aria-hidden="true" className="size-4" />
              )}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </button>
            <p className="text-sm text-muted-foreground" role={failed ? "alert" : undefined}>
              {failed ? "The form didn't go through. " : "Prefer email? "}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-cyan underline underline-offset-4"
              >
                Write to {profile.email}
              </a>
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

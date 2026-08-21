import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Globe, ArrowDown, ArrowUpRight } from "lucide-react";
import { SplitText, MagneticButton, Reveal } from "./Primitives";
import { Terminal } from "./Terminal";
import { HERO, SOCIALS } from "../data/portfolio";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const socialLinks = [
  { key: "github", href: SOCIALS.github, icon: Github, label: "GitHub" },
  { key: "linkedin", href: SOCIALS.linkedin, icon: Linkedin, label: "LinkedIn" },
  { key: "portfolio", href: SOCIALS.portfolio, icon: Globe, label: "Portfolio" },
  { key: "email", href: `mailto:${SOCIALS.email}`, icon: Mail, label: "Email" },
];

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300"
            data-testid="hero-badge"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {HERO.badge}
          </motion.div>

          <SplitText
            as="h1"
            text={HERO.headline}
            delay={0.15}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          />

          <Reveal delay={0.5}>
            <p className="mt-6 max-w-xl text-base text-zinc-400 sm:text-lg">{HERO.subheadline}</p>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#090a0f] transition-colors duration-200 hover:bg-indigo-100"
                data-testid="hero-view-work-btn"
              >
                View My Work
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </MagneticButton>
              <MagneticButton
                onClick={() => scrollTo("contact")}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/10"
                data-testid="hero-contact-btn"
              >
                Let's Work Together
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticButton>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="mt-8 flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target={s.key === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-200 hover:border-indigo-400/50 hover:text-white"
                  data-testid={`hero-social-${s.key}`}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
};

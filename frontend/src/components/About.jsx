import React from "react";
import { SectionHeading, Reveal, SpotlightCard } from "./Primitives";
import { ABOUT } from "../data/portfolio";
import { Terminal as TerminalIcon, Code2, Database, Bot, GraduationCap, Package } from "lucide-react";

const fieldIcons = [Code2, TerminalIcon, Database, Bot, GraduationCap, Package];

export const About = () => {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading
        index="01"
        kicker="ABOUT ME"
        title="Developer yang senang membangun sesuatu dari nol."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="text-lg leading-relaxed text-zinc-300 sm:text-xl">{ABOUT.story}</p>
          <p className="mt-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Saya memiliki pengalaman di beberapa bidang — mulai dari membangun antarmuka web,
            merancang REST API, hingga mengolah data dan mengotomatisasi pekerjaan yang berulang.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {ABOUT.fields.map((f, i) => {
              const Icon = fieldIcons[i % fieldIcons.length];
              return (
                <div
                  key={f}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-3 text-xs text-zinc-300 transition-colors duration-200 hover:border-indigo-500/30 hover:text-white sm:text-sm"
                  data-testid={`about-field-${i}`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-indigo-400" />
                  {f}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {ABOUT.stats.map((s, i) => (
              <SpotlightCard key={i} className="p-6" data-testid={`about-stat-${i}`}>
                <div className="font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-zinc-500">{s.label}</div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

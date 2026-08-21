import React from "react";
import { SectionHeading, Reveal } from "./Primitives";
import { SERVICES } from "../data/portfolio";

export const Services = () => {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading index="03" kicker="SERVICES" title="What I Can Build" />

      <div className="border-t border-white/[0.08]">
        {SERVICES.map((s, i) => (
          <Reveal key={s.number} delay={i * 0.05}>
            <div
              className="group grid grid-cols-1 items-start gap-2 border-b border-white/[0.08] py-8 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-12 sm:gap-6 sm:py-10"
              data-testid={`service-${s.number}`}
            >
              <div className="font-mono text-sm text-indigo-400 sm:col-span-2">{s.number}</div>
              <h3 className="text-xl font-semibold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:col-span-4 sm:text-2xl">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400 sm:col-span-6 sm:text-base">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

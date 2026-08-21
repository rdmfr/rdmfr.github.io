import React from "react";
import { SectionHeading, Reveal } from "./Primitives";
import { EXPERIENCE } from "../data/portfolio";

export const Experience = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading index="05" kicker="EXPERIENCE" title="Perjalanan & Pengalaman" />

      <div className="relative ml-2 border-l border-white/[0.1] pl-8 sm:ml-4 sm:pl-10">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <div className="relative pb-12 last:pb-0" data-testid={`experience-${i}`}>
              <span className="absolute -left-[41px] top-1.5 flex h-3.5 w-3.5 items-center justify-center sm:-left-[49px]">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-indigo-400 bg-[#090a0f]" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">{e.period}</span>
              <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">{e.role}</h3>
              <div className="mt-0.5 text-sm text-zinc-500">{e.org}</div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">{e.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

import React from "react";
import { SectionHeading, Reveal, SpotlightCard } from "./Primitives";
import { PRODUCTS, CURRENTLY_BUILDING, STATUS_STYLES } from "../data/portfolio";

const accentMap = {
  emerald: "text-emerald-300",
  cyan: "text-cyan-300",
  violet: "text-violet-300",
  indigo: "text-indigo-300",
};

export const DigitalProducts = () => {
  return (
    <section id="building" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading
        index="04"
        kicker="THE LAB"
        title="Things I'm Building"
        subtitle="Bukan sekadar mencari pekerjaan — saya juga membangun produk dan eksperimen saya sendiri."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <SpotlightCard className="h-full p-6" data-testid={`product-${p.name.replace(/\s+/g, "-").toLowerCase()}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">{p.tag}</span>
                <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${STATUS_STYLES[p.status]}`}>
                  {p.status}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0b0d15]/60 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-indigo-400">
            <span>Currently Building</span>
            <span className="h-px flex-1 bg-gradient-to-r from-indigo-500/40 to-transparent" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CURRENTLY_BUILDING.map((c) => (
              <div key={c.label} data-testid={`building-${c.label.toLowerCase()}`}>
                <div className={`font-mono text-xs uppercase tracking-wider ${accentMap[c.accent]}`}>{c.label}</div>
                <div className="mt-1.5 text-base font-medium text-white sm:text-lg">{c.value}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading, Reveal, SpotlightCard } from "./Primitives";
import { ProjectModal } from "./ProjectModal";
import { PROJECTS, STATUS_STYLES } from "../data/portfolio";

export const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading
        index="02"
        kicker="FEATURED PROJECTS"
        title="Selected Work & Case Studies"
        subtitle="Klik sebuah project untuk membuka case study lengkap: problem, solution, process, dan hasilnya."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className={i === 0 ? "md:col-span-2" : ""}>
            <SpotlightCard className="h-full">
              <button
                onClick={() => setSelected(p)}
                className="group flex h-full w-full flex-col text-left"
                data-testid={`project-card-${p.id}`}
              >
                <div className={`relative w-full overflow-hidden rounded-t-2xl ${i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                  <img
                    src={p.image}
                    alt={`${p.title} mockup`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e111a] via-[#0e111a]/20 to-transparent" />
                  <span className={`absolute right-4 top-4 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${STATUS_STYLES[p.status]}`}>
                    {p.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">{p.category}</span>
                  <h3 className="mt-2 flex items-center gap-2 text-xl font-bold tracking-tight text-white">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-300" />
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

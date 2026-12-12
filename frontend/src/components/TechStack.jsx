import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SectionHeading, Container } from "./Primitives";
import { TECH_GROUPS, SECTIONS } from "../data/portfolio";

export const TechStack = () => {
  const [active, setActive] = useState("all");
  const reduce = useReducedMotion();
  const tabs = [{ key: "all", label: "All Stack" }, ...TECH_GROUPS.map((g) => ({ key: g.key, label: g.label }))];

  const visible =
    active === "all"
      ? TECH_GROUPS.flatMap((g) => g.items)
      : TECH_GROUPS.find((g) => g.key === active).items;

  // de-dup by name (Python muncul di Backend & Data/AI)
  const seen = new Set();
  const list = visible.filter((it) => (seen.has(it.name) ? false : seen.add(it.name)));

  return (
    <section id="stack" className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading
          section={SECTIONS.stack}
          title="Tools & Technologies I Work With"
          subtitle="Filter berdasarkan kategori untuk melihat teknologi yang saya gunakan di tiap layer."
        />

        <div className="mt-[22px] flex flex-wrap gap-2" role="group" aria-label="Filter kategori teknologi">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              aria-pressed={active === t.key}
              className={`min-h-11 whitespace-nowrap rounded-full border px-4 py-2 text-sm lg:min-h-0 font-semibold transition-colors ${
                active === t.key
                  ? "border-olive bg-olive text-rice"
                  : "border-sand-strong bg-transparent text-olive hover:border-olive"
              }`}
              data-testid={`tech-tab-${t.key}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <motion.ul layout={!reduce} className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((it) => (
              <motion.li
                key={it.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="rounded-[14px] border border-sand-line bg-rice px-4 py-3.5"
                data-testid={`tech-card-${it.name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
              >
                <p className="m-0 font-bold text-ink">{it.name}</p>
                <p className="m-0 mt-0.5 text-[13px] leading-snug text-ink-muted">{it.desc}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
};

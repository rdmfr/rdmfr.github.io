import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./Primitives";
import { TECH_GROUPS } from "../data/portfolio";

export const TechStack = () => {
  const [active, setActive] = useState("all");
  const tabs = [{ key: "all", label: "All Stack" }, ...TECH_GROUPS.map((g) => ({ key: g.key, label: g.label }))];

  const visible =
    active === "all"
      ? TECH_GROUPS.flatMap((g) => g.items.map((it) => ({ ...it, group: g.label })))
      : TECH_GROUPS.find((g) => g.key === active).items.map((it) => ({ ...it, group: "" }));

  // de-dup by name for "all"
  const seen = new Set();
  const list = visible.filter((it) => (seen.has(it.name) ? false : seen.add(it.name)));

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading
        index="02"
        kicker="TECH STACK"
        title="Tools & Technologies I Work With"
        subtitle="Filter berdasarkan kategori untuk melihat teknologi yang saya gunakan di tiap layer."
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
              active === t.key
                ? "border-indigo-400/60 bg-indigo-500/15 text-white"
                : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-200"
            }`}
            data-testid={`tech-tab-${t.key}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((it) => (
            <motion.div
              key={it.name}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-200 hover:border-indigo-500/40"
              data-testid={`tech-card-${it.name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
            >
              <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-indigo-500/0 blur-2xl transition-colors duration-300 group-hover:bg-indigo-500/20" />
              <div className="font-mono text-sm font-semibold text-white">{it.name}</div>
              <div className="mt-1.5 text-xs leading-snug text-zinc-500 transition-colors duration-200 group-hover:text-zinc-400">
                {it.desc}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

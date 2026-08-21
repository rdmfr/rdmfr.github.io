import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Eye } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip,
} from "recharts";
import { STATUS_STYLES } from "../data/portfolio";

const CHART_COLORS = ["#34d399", "#818cf8", "#f472b6"];

const Section = ({ label, children }) => (
  <div>
    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400">{label}</h4>
    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{children}</p>
  </div>
);

const LinkBtn = ({ href, icon: Icon, children, testid }) => {
  const disabled = !href;
  return (
    <button
      disabled={disabled}
      onClick={() => href && window.open(href, "_blank", "noopener")}
      title={disabled ? "Link belum tersedia" : children}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 ${
        disabled
          ? "cursor-not-allowed border-white/5 text-zinc-600"
          : "border-white/15 text-zinc-200 hover:border-indigo-400/50 hover:bg-indigo-500/10"
      }`}
      data-testid={testid}
    >
      <Icon className="h-3.5 w-3.5" />
      {children}
    </button>
  );
};

export const ProjectModal = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
          data-testid="project-modal"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d15]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 p-2 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              aria-label="Close"
              data-testid="project-modal-close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] overflow-hidden">
              <img src={project.image} alt={`${project.title} mockup`} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d15] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-indigo-400">{project.category}</span>
                <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${STATUS_STYLES[project.status]}`}>
                  {project.status}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>

              {project.hasCharts && project.charts && (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <div className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">Sentiment Distribution</div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={project.charts.distribution}>
                        <XAxis dataKey="name" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} contentStyle={{ background: "#0b0d15", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 12 }} />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {project.charts.distribution.map((e, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <div className="mb-3 font-mono text-xs uppercase tracking-wider text-zinc-400">Model Comparison (accuracy %)</div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={project.charts.comparison} layout="vertical" margin={{ left: 10 }}>
                        <XAxis type="number" hide domain={[0, 100]} />
                        <YAxis type="category" dataKey="model" tick={{ fill: "#71717a", fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                        <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} contentStyle={{ background: "#0b0d15", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 12 }} />
                        <Bar dataKey="accuracy" radius={[0, 4, 4, 0]} fill="#818cf8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="sm:col-span-2 -mt-2 font-mono text-[10px] text-zinc-600">* Visualisasi bersifat ilustratif dari struktur eksperimen.</p>
                </div>
              )}

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Section label="Problem">{project.caseStudy.problem}</Section>
                <Section label="Solution">{project.caseStudy.solution}</Section>
                <Section label="Process">{project.caseStudy.process}</Section>
                <Section label="Challenges">{project.caseStudy.challenges}</Section>
                <Section label="Result">{project.caseStudy.result}</Section>
                <Section label="Architecture">{project.caseStudy.architecture}</Section>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.07] pt-6">
                <LinkBtn href={project.links.project} icon={Eye} testid="modal-view-project">View Project</LinkBtn>
                <LinkBtn href={project.links.source} icon={Github} testid="modal-view-source">View Source</LinkBtn>
                <LinkBtn href={project.links.demo} icon={ExternalLink} testid="modal-live-demo">Live Demo</LinkBtn>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

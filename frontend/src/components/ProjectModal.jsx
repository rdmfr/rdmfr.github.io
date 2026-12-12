import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Github, ExternalLink, Eye, MessageCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { StatusBadge, Chips } from "./Primitives";
import { waLink } from "../data/portfolio";

const CHART_COLORS = ["#3E5641", "#E0A12E", "#A65A3A"];

const Section = ({ label, children }) => (
  <div>
    <h4 className="m-0 text-[13px] font-bold text-turmeric-deep">{label}</h4>
    <p className="m-0 mt-1.5 text-[15px] leading-relaxed text-ink-soft">{children}</p>
  </div>
);

// Tombol link hanya dirender bila URL tersedia (tidak ada tombol mati).
const LinkBtn = ({ href, icon: Icon, children, testid }) =>
  href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-olive px-4 py-2 text-sm font-semibold text-olive no-underline transition-colors hover:bg-olive hover:text-rice"
      data-testid={testid}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {children}
    </a>
  ) : null;

const tooltipStyle = { background: "#FBFBF6", border: "1px solid #DADCCB", borderRadius: 8, fontSize: 12, color: "#20241F" };

export const ProjectModal = ({ project, onClose }) => {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 30);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [project, onClose]);

  const hasLinks = project && (project.links.project || project.links.source || project.links.demo || project.cta);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-ink/60 p-3 sm:p-8"
          onClick={onClose}
          data-lenis-prevent
          data-testid="project-modal"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-6 w-full max-w-3xl overflow-hidden rounded-[24px] border border-sand-line bg-paper text-ink"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-sand-line bg-paper text-ink transition-colors hover:border-olive"
              aria-label="Tutup case study"
              data-testid="project-modal-close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className={`relative overflow-hidden bg-sand ${project.id === "alfalah" ? "aspect-[9/4]" : "aspect-[16/9]"}`}>
              <img
                src={project.image}
                alt={project.imageAlt || `Tampilan ${project.title}`}
                className={`h-full w-full ${project.id === "atap" ? "object-contain p-4" : "object-cover object-top"}`}
              />
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                <span className="text-[13px] font-bold text-olive">{project.category}</span>
                {project.statusNote && <span className="text-[13px] font-semibold text-turmeric-deep">· {project.statusNote}</span>}
              </div>
              <h3 id="project-modal-title" className="m-0 mt-2.5 font-display text-[28px] font-bold leading-tight sm:text-[32px]">
                {project.title}
              </h3>
              <p className="m-0 mt-2.5 text-ink-soft">{project.description}</p>
              <Chips items={project.tech} className="mt-4" />

              {project.features && (
                <div className="mt-6 rounded-2xl bg-rice p-4">
                  <h4 className="m-0 text-[13px] font-bold text-turmeric-deep">Fitur</h4>
                  <ul className="m-0 mt-2 grid list-disc grid-cols-1 gap-x-6 gap-y-1 pl-5 text-[15px] text-ink-soft sm:grid-cols-2">
                    {project.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              )}

              {project.hasCharts && project.charts && (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-sand-line bg-rice p-4">
                    <div className="mb-3 text-xs font-bold text-ink-muted">Sentiment Distribution</div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={project.charts.distribution}>
                        <XAxis dataKey="name" tick={{ fill: "#4A564C", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis hide />
                        <Tooltip cursor={{ fill: "rgba(62,86,65,0.06)" }} contentStyle={tooltipStyle} />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                          {project.charts.distribution.map((e, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="rounded-xl border border-sand-line bg-rice p-4">
                    <div className="mb-3 text-xs font-bold text-ink-muted">Model Comparison (accuracy %)</div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={project.charts.comparison} layout="vertical" margin={{ left: 10 }}>
                        <XAxis type="number" hide domain={[0, 100]} />
                        <YAxis type="category" dataKey="model" tick={{ fill: "#4A564C", fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
                        <Tooltip cursor={{ fill: "rgba(62,86,65,0.06)" }} contentStyle={tooltipStyle} />
                        <Bar dataKey="accuracy" radius={[0, 4, 4, 0]} fill="#3E5641" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="m-0 -mt-1 text-xs text-ink-muted sm:col-span-2">* Visualisasi bersifat ilustratif dari struktur eksperimen.</p>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Section label="Problem">{project.caseStudy.problem}</Section>
                <Section label="Solution">{project.caseStudy.solution}</Section>
                <Section label="Process">{project.caseStudy.process}</Section>
                <Section label="Challenges">{project.caseStudy.challenges}</Section>
                <Section label="Result">{project.caseStudy.result}</Section>
                <Section label="Architecture">{project.caseStudy.architecture}</Section>
              </div>

              {project.gallery && (
                <div className="mt-8">
                  <h4 className="m-0 text-[13px] font-bold text-turmeric-deep">Tangkapan layar</h4>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {project.gallery.map((g) => (
                      <figure key={g.caption} className={`m-0 ${g.portrait ? "" : "col-span-2 sm:col-span-3"}`}>
                        <img
                          src={g.src}
                          alt={g.alt}
                          loading="lazy"
                          decoding="async"
                          className={`block w-full rounded-xl ${g.portrait ? "mx-auto max-w-[220px] border-[5px] border-ink" : "border border-sand-line"}`}
                        />
                        <figcaption className="mt-1.5 text-center text-xs text-ink-muted">{g.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                  {project.galleryNote && <p className="m-0 mt-3 text-xs text-ink-muted">{project.galleryNote}</p>}
                </div>
              )}

              {hasLinks && (
                <div className="mt-8 flex flex-wrap gap-2 border-t border-sand-line pt-6">
                  <LinkBtn href={project.links.project} icon={Eye} testid="modal-view-project">View Project</LinkBtn>
                  <LinkBtn href={project.links.source} icon={Github} testid="modal-view-source">View Source</LinkBtn>
                  <LinkBtn href={project.links.demo} icon={ExternalLink} testid="modal-live-demo">Live Demo</LinkBtn>
                  {project.cta && (
                    <LinkBtn href={waLink(project.cta.text)} icon={MessageCircle} testid="modal-cta">{project.cta.label}</LinkBtn>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

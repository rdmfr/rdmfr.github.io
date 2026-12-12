import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { STATUS_STYLES } from "../data/portfolio";

// ---------- Reveal: fade/slide halus saat discroll (mati bila reduced-motion) ----------
export const Reveal = ({ children, className = "", delay = 0, y = 18, once = true, as = "div" }) => {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </MotionTag>
  );
};

// ---------- Container ----------
export const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-6 ${className}`}>{children}</div>
);

// ---------- SectionHeading: "01 About me" (sentence case, kunyit tua) ----------
export const SectionHeading = ({ section, title, subtitle, tone = "light", as: H = "h2", className = "" }) => (
  <div className={className}>
    {section && (
      <p className={`m-0 text-[15px] font-bold ${tone === "dark" ? "text-turmeric-light" : "text-turmeric-deep"}`}>
        {section.index} {section.kicker}
      </p>
    )}
    <H className="mt-2 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.5px] sm:text-[36px] lg:text-[42px]">
      {title}
    </H>
    {subtitle && (
      <p className={`mt-2.5 max-w-2xl ${tone === "dark" ? "text-[#DCE3D8]" : "text-ink-soft"}`}>{subtitle}</p>
    )}
  </div>
);

// ---------- StatusBadge ----------
export const StatusBadge = ({ status, className = "" }) =>
  status ? (
    <span className={`inline-block whitespace-nowrap rounded-md px-2 py-[3px] text-xs font-bold leading-tight ${STATUS_STYLES[status] || ""} ${className}`}>
      {status}
    </span>
  ) : null;

// ---------- Card: kartu polos hangat ----------
export const Card = ({ children, className = "", as: Tag = "div", ...rest }) => (
  <Tag className={`rounded-[18px] border border-sand-line bg-paper ${className}`} {...rest}>
    {children}
  </Tag>
);

// ---------- Marquee ----------
// Bergerak otomatis > 5 detik, jadi wajib bisa dijeda (WCAG 2.2.2): hover, fokus, atau tombol.
export const Marquee = ({ items }) => {
  const [paused, setPaused] = useState(false);
  return (
  <div className={`marquee-pause relative overflow-hidden border-y border-sand-line bg-paper py-3.5 ${paused ? "is-paused" : ""}`} aria-label="Teknologi yang saya gunakan">
    <button
      type="button"
      onClick={() => setPaused((v) => !v)}
      aria-pressed={paused}
      aria-label={paused ? "Jalankan animasi teknologi" : "Jeda animasi teknologi"}
      className="absolute inset-y-0 right-0 z-10 flex w-11 items-center justify-center border-l border-sand-line bg-paper text-olive transition-colors hover:text-turmeric-deep motion-reduce:hidden"
      data-testid="marquee-toggle"
    >
      {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
    </button>
    <ul className="animate-marquee flex w-max items-center whitespace-nowrap motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2">
      {[...items, ...items].map((it, i) => (
        <li
          key={i}
          aria-hidden={i >= items.length ? "true" : undefined}
          className={`flex items-center text-sm font-semibold tracking-[1px] text-olive ${i >= items.length ? "motion-reduce:hidden" : ""}`}
        >
          <span className="px-5">{it}</span>
          <span className="text-turmeric-deep" aria-hidden="true">◆</span>
        </li>
      ))}
    </ul>
  </div>
  );
};

// ---------- Tag list: dipisah koma ----------
export const TagList = ({ items, className = "" }) => (
  <p className={`m-0 text-[13px] text-ink-muted ${className}`}>{items.join(", ")}</p>
);

// ---------- Chips (tag kecil berlatar pasir) ----------
export const Chips = ({ items, className = "" }) => (
  <ul className={`m-0 flex list-none flex-wrap gap-1.5 p-0 ${className}`}>
    {items.map((t) => (
      <li key={t} className="rounded-md bg-sand px-[9px] py-[3px] text-[13px] text-ink">
        {t}
      </li>
    ))}
  </ul>
);

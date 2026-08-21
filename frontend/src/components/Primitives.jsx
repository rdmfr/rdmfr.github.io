import React, { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

// ---------- SplitText: kinetic word-by-word reveal ----------
export const SplitText = ({ text, className = "", delay = 0, as: Tag = "h1" }) => {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion(Tag);
  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: reduce ? 0 : 0.05, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: "0%", opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
};

// ---------- Reveal: scroll-triggered fade/slide ----------
export const Reveal = ({ children, className = "", delay = 0, y = 28, once = true }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
};

// ---------- SpotlightCard: mouse-tracking radial glow ----------
export const SpotlightCard = ({ children, className = "", ...rest }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: -200, y: -200, active: false });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e111a]/80 transition-colors duration-300 hover:border-indigo-500/40 ${className}`}
      {...rest}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${pos.x}px ${pos.y}px, hsl(239 84% 67% / 0.14), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

// ---------- MagneticButton: subtle pull toward cursor ----------
export const MagneticButton = ({ children, className = "", as: Tag = "button", strength = 0.35, ...rest }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [t, setT] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    setT({ x: (e.clientX - (r.left + r.width / 2)) * strength, y: (e.clientY - (r.top + r.height / 2)) * strength });
  };
  const MotionTag = motion(Tag);
  return (
    <MotionTag
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      animate={{ x: t.x, y: t.y }}
      transition={{ type: "spring", stiffness: 220, damping: 15, mass: 0.4 }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

// ---------- SectionHeading: numbered chapter index ----------
export const SectionHeading = ({ index, kicker, title, subtitle, id }) => (
  <div className="mb-12 sm:mb-16" id={id}>
    <Reveal>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-indigo-400">
        <span>// {index}. {kicker}</span>
        <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-indigo-500/50 to-transparent" />
      </div>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className="mt-4 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
    </Reveal>
    {subtitle && (
      <Reveal delay={0.14}>
        <p className="mt-4 max-w-2xl text-sm text-zinc-400 sm:text-base">{subtitle}</p>
      </Reveal>
    )}
  </div>
);

// ---------- NoiseOverlay ----------
export const NoiseOverlay = () => <div className="noise-overlay" aria-hidden="true" />;

// ---------- CursorSpotlight: subtle global glow that follows cursor ----------
export const CursorSpotlight = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  useEffect(() => {
    if (reduce || window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    const move = (e) => {
      el.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [reduce]);
  if (reduce) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full opacity-40 blur-[120px] will-change-transform"
      style={{ background: "radial-gradient(circle, hsl(239 84% 60% / 0.18), transparent 60%)" }}
    />
  );
};

// ---------- Marquee ----------
export const Marquee = ({ items }) => (
  <div className="marquee-pause relative flex w-full overflow-hidden border-y border-white/[0.06] bg-[#0c0e17]/50 py-5">
    <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
      {[...items, ...items].map((it, i) => (
        <span key={i} className="mx-8 flex items-center gap-8 font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          {it}
          <span className="text-indigo-500">◆</span>
        </span>
      ))}
    </div>
  </div>
);

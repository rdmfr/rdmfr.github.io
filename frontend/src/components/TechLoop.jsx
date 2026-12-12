import React, { useState } from "react";
import { Pause, Play, Webhook, Workflow, BarChart3, Package } from "lucide-react";
import { SiLaravel, SiReact, SiPython, SiMysql, SiTailwindcss, SiPhp, SiGithub } from "react-icons/si";
import LogoLoop from "./reactbits/LogoLoop";

const TECH = [
  { label: "Laravel", Icon: SiLaravel },
  { label: "React.js", Icon: SiReact },
  { label: "Python", Icon: SiPython },
  { label: "REST API", Icon: Webhook },
  { label: "MySQL", Icon: SiMysql },
  { label: "Tailwind CSS", Icon: SiTailwindcss },
  { label: "Automation", Icon: Workflow },
  { label: "Data Analysis", Icon: BarChart3 },
  { label: "PHP", Icon: SiPhp },
  { label: "Git / GitHub", Icon: SiGithub },
  { label: "Digital Products", Icon: Package },
];

const LOGOS = TECH.map(({ label, Icon }) => ({
  title: label,
  ariaLabel: label,
  node: (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap font-sans text-sm font-semibold uppercase tracking-[1px] text-olive">
      <Icon className="h-[18px] w-[18px] shrink-0 text-turmeric-deep" aria-hidden="true" />
      {label}
    </span>
  ),
}));

// Running text (React Bits LogoLoop). Bergerak otomatis > 5 detik, jadi wajib bisa dijeda (WCAG 2.2.2):
// berhenti saat di-hover, dan ada tombol jeda untuk sentuh/keyboard. Diam bila prefers-reduced-motion.
export const TechLoop = () => {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative border-y border-sand-line bg-paper py-4">
      <LogoLoop
        logos={LOGOS}
        speed={paused ? 0 : 55}
        direction="left"
        logoHeight={18}
        gap={44}
        pauseOnHover
        fadeOut
        fadeOutWidth={0.06}
        draggable={false}
        ariaLabel="Teknologi yang saya gunakan"
        className="mr-11"
      />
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
    </div>
  );
};

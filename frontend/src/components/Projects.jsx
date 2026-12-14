import React, { useState, useCallback, lazy, Suspense } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SectionHeading, Reveal, Container, StatusBadge, Chips } from "./Primitives";
import { PROJECTS, FEATURED_NEW, EXTRA_PROJECTS, SECTIONS, waLink } from "../data/portfolio";

const ALL = [...FEATURED_NEW, ...PROJECTS];

// Modal (beserta recharts) dimuat terpisah, baru saat project pertama dibuka.
// Grid bento (React Bits MagicBento) ada jauh di bawah layar pertama: dimuat sebagai chunk terpisah.
const MagicBento = lazy(() => import("./reactbits/MagicBento"));

const ProjectModal = lazy(() => import("./ProjectModal").then((m) => ({ default: m.ProjectModal })));

// Tombol judul yang "meregang" menutupi seluruh kartu (kartu bisa diklik tanpa nested button).
const CardTitleButton = ({ project, onOpen, className = "" }) => (
  <button
    type="button"
    onClick={() => onOpen(project)}
    className={`text-left after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-turmeric-deep ${className}`}
    data-testid={`project-card-${project.id}`}
  >
    {project.title}
    <span className="sr-only">, buka case study</span>
  </button>
);

const CaseStudyHint = () => (
  <p className="m-0 mt-4 inline-flex items-center gap-1 text-sm font-bold text-olive">
    Lihat case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
  </p>
);

const BrowserFrame = ({ src, alt, caption }) => (
  <figure className="m-0 overflow-hidden rounded-2xl border border-sand-line bg-sand">
    <div className="flex gap-1.5 bg-[#E1E3D3] px-3 py-2.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#D08A6A]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#D9B86A]" />
      <span className="h-2.5 w-2.5 rounded-full bg-olive-light" />
    </div>
    <img src={src} alt={alt} width="1440" height="640" loading="lazy" decoding="async" className="block aspect-[9/4] w-full object-cover object-top" />
    {caption && <figcaption className="bg-paper px-3 py-2 text-xs font-medium text-ink-muted">{caption}</figcaption>}
  </figure>
);

const AlfalahCard = ({ p, onOpen }) => (
  <article id={`project-${p.id}`} className="group relative mt-10 flex flex-wrap items-center gap-9 rounded-3xl border border-sand-line bg-paper p-5 transition-colors hover:border-olive sm:p-6">
    <div className="min-w-0 flex-[999_1_540px]">
      <BrowserFrame src={p.image} alt={p.imageAlt} caption={p.imageCaption} />
    </div>
    <div className="min-w-0 flex-[1_1_340px]">
      <p className="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <StatusBadge status={p.status} />
        <span className="text-[13px] font-bold text-olive">{p.category}</span>
        {p.statusNote && <span className="text-[13px] font-semibold text-turmeric-deep">· {p.statusNote}</span>}
      </p>
      <h3 className="m-0 mt-2.5 font-display text-[26px] font-bold leading-tight sm:text-[28px]">
        <CardTitleButton project={p} onOpen={onOpen} />
      </h3>
      <p className="m-0 mt-2.5 text-ink-soft">{p.description}</p>
      <Chips items={p.tech} className="mt-3.5" />
      <CaseStudyHint />
    </div>
  </article>
);

const AtapCard = ({ p, onOpen }) => (
  <article id={`project-${p.id}`} className="group relative mt-6 flex flex-wrap-reverse items-center gap-9 rounded-3xl border border-sand-line bg-paper p-5 transition-colors hover:border-olive sm:p-6">
    <div className="min-w-0 flex-[1_1_340px]">
      <p className="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <StatusBadge status={p.status} />
        <span className="text-[13px] font-bold text-olive">{p.category}</span>
        {p.statusNote && <span className="text-[13px] font-semibold text-turmeric-deep">· {p.statusNote}</span>}
      </p>
      <h3 className="m-0 mt-2.5 font-display text-[26px] font-bold leading-tight sm:text-[28px]">
        <CardTitleButton project={p} onOpen={onOpen} />
      </h3>
      <p className="m-0 mt-2.5 text-ink-soft">{p.description}</p>
      <Chips items={p.tech} className="mt-3.5" />
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        {p.cta && (
          <a
            href={waLink(p.cta.text)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-olive px-4 py-2 lg:min-h-0 text-sm font-semibold text-rice no-underline transition-colors hover:bg-[#344A37]"
            data-testid="atap-cta"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {p.cta.label}
          </a>
        )}
        <CaseStudyHint />
      </div>
    </div>
    <div className="flex min-w-0 flex-[999_1_540px] items-end gap-3.5">
      <img src={p.posters[0].src} alt={p.posters[0].alt} width="800" height="1000" loading="lazy" decoding="async" className="block w-full min-w-0 flex-1 rounded-2xl" />
      <img src={p.image} alt={p.imageAlt} width="720" height="1600" loading="lazy" decoding="async" className="hidden w-[30%] min-w-0 flex-[0_1_30%] rounded-[20px] border-[6px] border-[#1F2A22] sm:block" />
      <img src={p.posters[1].src} alt={p.posters[1].alt} width="800" height="1000" loading="lazy" decoding="async" className="block w-full min-w-0 flex-1 rounded-2xl" />
    </div>
  </article>
);

// Susunan bento 4 kolom: OmniPOS paling besar, lalu kartu lain mengisi celah.
const SPANS = {
  omnipos: { colSpan: 2, rowSpan: 2 },
  sekolah: { colSpan: 2 },
};

// Gambar di panel atas, teks di bawah pada latar terang: judul tidak pernah bertumpuk dengan isi screenshot.
const ImageCardContent = ({ p, size }) => (
  <div className="flex h-full min-h-0 flex-col gap-3">
    <div className="relative min-h-0 flex-1 overflow-hidden rounded-[12px] border border-sand-line bg-sand">
      <img
        src={p.image}
        alt=""
        width="1280"
        height="632"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>
    <div className="min-w-0">
      <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1">
        <StatusBadge status={p.status} />
        <span className="truncate text-xs font-bold text-olive">{p.category}</span>
      </p>
      <h3 className={`m-0 mt-1.5 font-display font-bold leading-tight text-ink ${size === "big" ? "text-[26px]" : "text-lg"}`}>{p.title}</h3>
      {size !== "small" && (
        <p className={`m-0 mt-1 text-sm leading-snug text-ink-soft ${size === "big" ? "line-clamp-2" : "line-clamp-1"}`}>{p.description}</p>
      )}
      {size === "big" && <p className="m-0 mt-1.5 text-xs text-ink-muted">{p.tech.join(", ")}</p>}
    </div>
  </div>
);

const TextCardContent = ({ x }) => (
  <div className="flex h-full flex-col gap-2">
    <p className="m-0"><StatusBadge status={x.status} /></p>
    <h3 className="m-0 mt-auto font-display text-xl font-bold leading-tight text-ink">{x.title}</h3>
    <p className="m-0 line-clamp-3 text-sm leading-snug text-ink-soft">{x.description}</p>
    {x.relatedProjectId && (
      <p className="m-0 inline-flex items-center gap-1 text-sm font-bold text-olive">
        Lihat contoh: BERT Sentiment Analysis <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </p>
    )}
  </div>
);

export const Projects = () => {
  const [selected, setSelectedState] = useState(null);
  const [modalLoaded, setModalLoaded] = useState(false);
  const setSelected = useCallback((p) => {
    if (p) setModalLoaded(true);
    setSelectedState(p);
  }, []);
  const [alfalah, atap] = FEATURED_NEW;

  const openById = (id) => setSelected(ALL.find((x) => x.id === id) || null);
  const close = useCallback(() => setSelected(null), [setSelected]);

  const bentoItems = [
    ...PROJECTS.map((p) => ({
      id: p.id,
      testId: `project-card-${p.id}`,
      title: p.title,
      ariaLabel: `${p.title}, buka case study`,
      ...(SPANS[p.id] || {}),
      onClick: () => setSelected(p),
      content: <ImageCardContent p={p} size={SPANS[p.id]?.rowSpan === 2 ? "big" : SPANS[p.id] ? "wide" : "small"} />,
    })),
    ...EXTRA_PROJECTS.map((x) => ({
      id: x.id,
      testId: `extra-project-${x.id}`,
      title: x.title,
      ariaLabel: x.relatedProjectId ? `${x.title}, lihat contoh BERT Sentiment Analysis` : x.title,
      onClick: x.relatedProjectId ? () => openById(x.relatedProjectId) : undefined,
      content: <TextCardContent x={x} />,
    })),
  ];

  return (
    <section id="projects" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          section={SECTIONS.projects}
          title="Selected Work & Case Studies"
          subtitle="Klik sebuah project untuk membuka case study lengkap: problem, solution, process, dan hasilnya."
        />

        <Reveal>
          <AlfalahCard p={alfalah} onOpen={setSelected} />
        </Reveal>
        <Reveal>
          <AtapCard p={atap} onOpen={setSelected} />
        </Reveal>

        <Reveal className="mt-6">
          <Suspense fallback={<div className="min-h-[560px] sm:min-h-[800px]" aria-hidden="true" />}>
          <MagicBento
            items={bentoItems}
            columns={4}
            rowHeight={250}
            gap={16}
            radius={20}
            theme="light"
            glowColor="224, 161, 46"
            textAutoHide={false}
            enableSpotlight
            spotlightRadius={320}
            enableBorderGlow
            enableStars
            particleCount={18}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect
            intro={false}
            style={{
              "--mb-surface": "#FBFBF6",
              "--mb-edge": "rgba(32, 36, 31, 0.10)",
              "--mb-highlight": "rgba(255, 255, 255, 0.9)",
              "--mb-shadow": "0 18px 36px -28px rgba(32, 36, 31, 0.35)",
              "--mb-ink": "#20241F",
              "--mb-muted": "#4A564C",
              "--mb-focus": "#8A5F12",
              "--mb-glow-alpha": 0.95,
              "--mb-spot-alpha": 0.1,
            }}
          />
          </Suspense>
        </Reveal>
      </Container>

      {modalLoaded && (
        <Suspense fallback={null}>
          <ProjectModal project={selected} onClose={close} />
        </Suspense>
      )}
    </section>
  );
};

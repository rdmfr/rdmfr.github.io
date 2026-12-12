import React, { useState, useCallback, lazy, Suspense } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SectionHeading, Reveal, Container, StatusBadge, Chips, TagList } from "./Primitives";
import { PROJECTS, FEATURED_NEW, EXTRA_PROJECTS, SECTIONS, waLink } from "../data/portfolio";

const ALL = [...FEATURED_NEW, ...PROJECTS];

// Modal (beserta recharts) dimuat terpisah, baru saat project pertama dibuka.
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

const GridCard = ({ p, onOpen }) => (
  <article className="group relative flex w-full flex-col overflow-hidden rounded-[20px] border border-sand-line bg-paper transition-colors hover:border-olive">
    <div className="relative aspect-video overflow-hidden bg-sand">
      <img
        src={p.image}
        alt={`Tampilan ${p.title}`}
        width="1280"
        height="632"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <StatusBadge status={p.status} className="absolute right-3.5 top-3.5" />
    </div>
    <div className="flex flex-grow flex-col gap-2 p-5">
      <p className="m-0 text-[13px] font-bold text-olive">{p.category}</p>
      <h3 className="m-0 font-display text-[22px] font-bold leading-tight">
        <CardTitleButton project={p} onOpen={onOpen} />
      </h3>
      <p className="m-0 flex-grow text-[15px] text-ink-soft">{p.description}</p>
      <TagList items={p.tech} className="mt-1.5" />
    </div>
  </article>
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

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05} className="flex">
              <GridCard p={p} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {EXTRA_PROJECTS.map((x) => (
            <div key={x.id} className="rounded-[20px] border border-sand-line bg-paper p-5" data-testid={`extra-project-${x.id}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="m-0 font-display text-xl font-bold leading-tight">{x.title}</h3>
                <StatusBadge status={x.status} />
              </div>
              <p className="m-0 mt-2 text-[15px] text-ink-soft">{x.description}</p>
              {x.relatedProjectId && (
                <button
                  type="button"
                  onClick={() => openById(x.relatedProjectId)}
                  className="-my-3 mt-0 inline-flex items-center gap-1 py-3 text-sm font-bold text-olive underline decoration-sand-strong underline-offset-4 hover:text-turmeric-deep"
                >
                  Lihat contoh: BERT Sentiment Analysis
                </button>
              )}
            </div>
          ))}
        </div>
      </Container>

      {modalLoaded && (
        <Suspense fallback={null}>
          <ProjectModal project={selected} onClose={close} />
        </Suspense>
      )}
    </section>
  );
};

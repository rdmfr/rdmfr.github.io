import React from "react";
import { SectionHeading, Reveal, Container } from "./Primitives";
import { ABOUT, IDENTITY, SECTIONS, SKILLS } from "../data/portfolio";
import { DeferredHalftone } from "./DeferredHalftone";
import formalPhoto from "../assets/portfolio/profile-formal.webp";

const scrollToContact = (e) => {
  e.preventDefault();
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
};

export const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)]">
          <Reveal className="min-w-0">
            <SectionHeading section={SECTIONS.about} title={ABOUT.title} />
            <div className="mt-[18px] space-y-3.5 text-[17px] text-ink-soft">
              {ABOUT.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="m-0">{p}</p>
              ))}
            </div>
            <blockquote className="m-0 mt-5 border-l-[3px] border-turmeric pl-4 font-display text-lg font-semibold leading-snug text-olive">
              “{IDENTITY.positioning}”
            </blockquote>
            <ul className="m-0 mt-[22px] flex list-none flex-wrap gap-2.5 p-0">
              {ABOUT.fields.map((f, i) => (
                <li
                  key={f}
                  className="rounded-full bg-sand px-3.5 py-[7px] text-sm font-semibold text-olive"
                  data-testid={`about-field-${i}`}
                >
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {ABOUT.stats.map((s, i) => (
                <div key={s.label} className="rounded-[18px] border border-sand-line bg-paper p-[18px]" data-testid={`about-stat-${i}`}>
                  <p className="m-0 font-display text-[30px] font-bold leading-[1.1] text-olive">{s.value}</p>
                  <p className="m-0 mt-1.5 text-sm font-semibold text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="grid min-w-0 grid-cols-2 content-start gap-3.5">
            {/* Foto formal dengan efek halftone (React Bits). Arahkan kursor / ketuk untuk melihat foto aslinya. */}
            <figure className="col-span-2 m-0">
              <div
                role="img"
                aria-label={`Foto formal ${IDENTITY.fullName}`}
                className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-sand-line bg-paper"
                data-testid="about-halftone"
              >
                <DeferredHalftone
                  src={formalPhoto}
                  width="800"
                  height="1032"
                  mode="duotone"
                  shape="dot"
                  cellSize={7}
                  angle={45}
                  inkColor="#20241F"
                  accentColor="#E0A12E"
                  paperColor="#FBFBF6"
                  contrast={1.15}
                  revealRadius={140}
                  softness={0.6}
                  linger={1.4}
                  clickBurst
                  intro
                />
              </div>
              <figcaption className="mt-2 text-center text-xs text-ink-muted">
                Arahkan kursor atau ketuk foto untuk melihat versi aslinya.
              </figcaption>
            </figure>
            <div className="col-span-2 rounded-[18px] bg-olive p-[18px] text-rice" data-testid="about-profile-card">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="m-0 font-bold">{IDENTITY.fullName}</p>
                  <p className="m-0 text-[13px] text-olive-pale">{IDENTITY.role}</p>
                  <p className="m-0 mt-1 text-[13px] text-olive-pale">
                    <span aria-hidden="true">● </span>Available
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-rice px-4 py-2 text-sm lg:min-h-0 font-bold text-olive no-underline transition-colors hover:bg-white"
                  data-testid="about-contact-btn"
                >
                  Contact
                </a>
              </div>
              <p className="m-0 mt-3 border-t border-white/15 pt-3 text-[13px] leading-relaxed text-[#DCE3D8]">
                {IDENTITY.roles.join(", ")}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <h3 className="m-0 font-display text-2xl font-bold text-ink">Skills &amp; Expertise</h3>
          <p className="m-0 mt-1.5 text-[15px] text-ink-soft">Bidang yang saya kerjakan, dikelompokkan per area.</p>
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((g) => (
              <div key={g.group} className="rounded-2xl border border-sand-line bg-paper p-[18px]" data-testid={`skill-group-${g.group.replace(/\W+/g, "-").toLowerCase()}`}>
                <p className="m-0 font-bold text-ink">{g.group}</p>
                <p className="m-0 mt-1 text-sm text-ink-soft">{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

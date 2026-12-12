import React from "react";
import { SectionHeading, Reveal } from "./Primitives";
import { EXPERIENCE, EDUCATION, CERTIFICATIONS, SECTIONS } from "../data/portfolio";

export const Experience = () => {
  return (
    <section id="experience" className="min-w-0 flex-[1_1_460px]">
      <SectionHeading section={SECTIONS.experience} title="Perjalanan & Pengalaman" />

      <ol className="m-0 mt-5 list-none p-0">
        {EXPERIENCE.map((e, i) => (
          <Reveal as="li" key={e.role} delay={i * 0.05} className="relative border-l-2 border-sand-line py-[18px] pl-[22px]">
            <div data-testid={`experience-${i}`}>
              <span className="absolute -left-[7px] top-6 h-3 w-3 rounded-full bg-olive" aria-hidden="true" />
              {e.period && <p className="m-0 text-[13px] font-semibold text-turmeric-deep">{e.period}</p>}
              <h3 className="m-0 mt-0.5 text-lg font-bold">{e.role}</h3>
              <p className="m-0 text-sm text-ink-muted">{e.org}</p>
              <p className="m-0 mt-1.5 text-[15px] text-ink-soft">{e.desc}</p>
              {e.points && <p className="m-0 mt-1.5 text-sm text-ink-muted">{e.points.join(", ")}</p>}
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-8 grid grid-cols-1 gap-3.5">
        <div className="rounded-2xl border border-sand-line bg-rice p-[18px]" data-testid="education">
          <h3 className="m-0 text-[13px] font-bold text-turmeric-deep">Pendidikan</h3>
          <p className="m-0 mt-1 font-bold">{EDUCATION.degree}</p>
          <p className="m-0 text-sm text-ink-muted">
            {[EDUCATION.major, EDUCATION.institution].filter(Boolean).join(", ")}
          </p>
          <p className="m-0 mt-1 text-sm text-ink-soft">
            IPK {EDUCATION.gpa} · Lulus {EDUCATION.graduated}
          </p>
        </div>
        <div className="rounded-2xl border border-sand-line bg-rice p-[18px]" data-testid="certifications">
          <h3 className="m-0 text-[13px] font-bold text-turmeric-deep">Sertifikasi</h3>
          <ul className="m-0 mt-2 grid list-none grid-cols-1 gap-x-5 gap-y-1 p-0 text-sm text-ink-soft sm:grid-cols-2">
            {CERTIFICATIONS.map((c) => (
              <li key={c} className="relative pl-3.5 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-olive-light before:content-['']">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

import React from "react";
import { SectionHeading, Reveal, Container } from "./Primitives";
import { SERVICES, SECTIONS } from "../data/portfolio";

export const Services = () => {
  return (
    <section id="services" className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading section={SECTIONS.services} title="What I Can Build" />
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 0.04} className="rounded-[18px] border border-sand-line bg-rice p-[22px]">
              <div data-testid={`service-${s.number}`}>
                <p className="m-0 font-display text-[26px] text-turmeric-deep">{s.number}</p>
                <h3 className="m-0 mt-2 text-lg font-bold">{s.title}</h3>
                <p className="m-0 mt-1.5 text-[15px] text-ink-soft">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
};

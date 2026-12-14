import React from "react";
import { SectionHeading, Reveal, Container, StatusBadge } from "./Primitives";
import { PRODUCTS, CURRENTLY_BUILDING, SECTIONS } from "../data/portfolio";

export const DigitalProducts = () => {
  return (
    <section id="building" className="py-16 sm:py-20">
      <Container className="flex flex-wrap gap-10">
        <div className="min-w-0 flex-[999_1_560px]">
          <SectionHeading
            section={SECTIONS.building}
            title="Things I'm Building"
            subtitle="Bukan sekadar mencari pekerjaan — saya juga membangun produk dan eksperimen saya sendiri."
          />
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
              <Reveal
                as="li"
                key={p.name}
                delay={i * 0.04}
                className="rounded-2xl border border-sand-line bg-paper p-[18px]"
              >
                <div data-testid={`product-${p.name.replace(/\s+/g, "-").toLowerCase()}`}>
                  <p className="m-0 flex items-start justify-between gap-2 text-[13px] font-bold">
                    <span className="text-ink-muted">{p.tag}</span>
                    <StatusBadge status={p.status} />
                  </p>
                  <h3 className="m-0 mt-2 text-lg font-bold">{p.name}</h3>
                  <p className="m-0 mt-1 text-sm text-ink-soft">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="min-w-0 flex-[1_1_300px] self-start rounded-[20px] bg-ink p-6 text-sand lg:mt-[118px]">
          <h3 className="m-0 text-[15px] font-bold text-turmeric-light">Currently building</h3>
          <dl className="m-0 mt-1">
            {CURRENTLY_BUILDING.map((c) => (
              <div key={c.label} className="flex justify-between gap-3 border-b border-[#3A473D] py-3 last:border-b-0" data-testid={`building-${c.label.toLowerCase()}`}>
                <dt className="text-sm text-[#A9B5A6]">{c.label}</dt>
                <dd className="m-0 text-right font-semibold text-rice">{c.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
};

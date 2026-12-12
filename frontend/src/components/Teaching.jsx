import React from "react";
import { SectionHeading, Reveal, Container } from "./Primitives";
import { TEACHING, SECTIONS } from "../data/portfolio";
import bbpvpPhoto from "../assets/portfolio/bbpvp.webp";

export const Teaching = () => {
  return (
    <section id="teaching" className="py-16 sm:py-20">
      <Container>
        <Reveal className="flex flex-wrap overflow-hidden rounded-[28px] bg-olive text-rice">
          <figure className="relative m-0 min-w-0 flex-[999_1_560px]">
            <img
              src={bbpvpPhoto}
              alt="Foto bersama peserta Pelatihan Digital Marketing Dasar di BBPVP Bandung"
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
              className="block h-full min-h-[260px] w-full object-cover sm:min-h-[320px]"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 w-fit rounded-[10px] bg-[rgba(31,42,34,0.85)] px-3 py-2 text-[13px] text-rice">
              Pelatihan Digital Marketing Dasar · BBPVP Bandung
            </figcaption>
          </figure>

          <div className="min-w-0 flex-[1_1_360px] px-6 py-9 sm:px-9 sm:py-10">
            <SectionHeading section={SECTIONS.teaching} title="Teaching & Sharing" tone="dark" />
            <p className="m-0 mt-3 text-[#DCE3D8]">
              Selain menjadi developer, saya juga mengajar Informatika dan Pemrograman
              Berorientasi Objek, berbagi pengetahuan tentang fondasi dan praktik pengembangan
              perangkat lunak.
            </p>
            <ul className="m-0 mt-[18px] flex list-none flex-col gap-2.5 p-0">
              {TEACHING.map((t, i) => (
                <li key={t.title} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5" data-testid={`teaching-${i}`}>
                  <span className="min-w-[130px] font-bold text-[#FFF8EE]">{t.title}</span>
                  <span className="text-sm text-[#CFDACB]">{t.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};

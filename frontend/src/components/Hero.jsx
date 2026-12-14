import React from "react";
import { HERO, SOCIALS, IDENTITY, waLink } from "../data/portfolio";
import atapBeranda from "../assets/portfolio/atap-beranda.webp";
import StarBorder from "./reactbits/StarBorder";

const socialLinks = [
  { key: "github", href: SOCIALS.github, label: "GitHub", external: true },
  { key: "linkedin", href: SOCIALS.linkedin, label: "LinkedIn", external: true },
  { key: "whatsapp", href: waLink(), label: "WhatsApp", external: true },
  { key: "email", href: `mailto:${SOCIALS.email}`, label: "Email" },
  { key: "portfolio", href: SOCIALS.portfolio, label: SOCIALS.portfolioLabel, external: true },
];

const scrollToId = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const Hero = () => {
  return (
    <section id="home" className="pt-[92px] lg:pt-[96px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 pb-16 pt-6 sm:px-6 lg:min-h-[calc(100svh-96px)] lg:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] lg:gap-x-16 lg:pb-16 lg:pt-4">
        {/* Teks utama */}
        <div className="min-w-0">
          <h1 className="m-0 font-display text-[40px] font-bold leading-[1.02] tracking-[-1.5px] text-ink sm:text-[52px] lg:text-[clamp(52px,5.4vw,68px)]">
            {HERO.headline}
          </h1>
          <p className="mt-[22px] max-w-[580px] text-[17px] text-ink-soft sm:text-[19px]">{HERO.subheadline}</p>

          <div className="mt-[30px] flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              onClick={scrollToId("projects")}
              className="whitespace-nowrap rounded-xl bg-turmeric px-[26px] py-[15px] text-center text-base font-bold text-ink no-underline transition-colors hover:bg-[#D3941F]"
              data-testid="hero-view-work-btn"
            >
              View My Work
            </a>
            <StarBorder
              as="a"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              theme="light"
              color="#E0A12E"
              backgroundColor="#F1F0E8"
              textColor="#3E5641"
              borderColor="rgba(62, 86, 65, 0.5)"
              radius={12}
              thickness={1.5}
              duration={5}
              glow={0.7}
              className="whitespace-nowrap px-6 py-[15px] text-base font-semibold"
              data-testid="hero-contact-btn"
            >
              Let's Work Together
            </StarBorder>
          </div>

          <ul className="m-0 mt-[22px] flex list-none flex-wrap gap-x-[18px] gap-y-3 p-0 text-sm font-semibold" aria-label="Tautan sosial">
            {socialLinks.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="-my-1.5 inline-block py-1.5 text-olive underline decoration-sand-strong underline-offset-4 transition-colors hover:text-turmeric-deep"
                  data-testid={`hero-social-${s.key}`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Foto profil (tanpa latar) di atas panel olive + HP Atap */}
        <div className="relative mx-auto w-full max-w-[360px] min-w-0 sm:max-w-[420px] lg:mx-0 lg:max-w-none lg:justify-self-end">
          <div className="relative pb-9 pl-9 sm:pb-10 sm:pl-10">
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[17%] overflow-hidden rounded-[28px] bg-olive">
                <div className="absolute left-1/2 top-[-18%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-turmeric/30 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(rgba(251,251,246,0.09)_1px,transparent_1px)] [background-size:14px_14px]" />
              </div>
              <img
                src={IDENTITY.avatarUrl}
                alt={`Foto ${IDENTITY.name}`}
                width="840"
                height="975"
                fetchPriority="high"
                className="relative block h-auto w-full rounded-b-[28px]"
              />
            </div>
            <img
              src={atapBeranda}
              alt="Layar beranda aplikasi kasir Atap buatan saya"
              width="720"
              height="1600"
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 left-0 z-[2] block w-[32%] -rotate-[5deg] rounded-[18px] border-[5px] border-ink shadow-[0_18px_40px_rgba(32,36,31,0.28)] motion-reduce:rotate-0"
            />
          </div>
          <a
            href="#project-alfalah"
            onClick={scrollToId("project-alfalah")}
            className="absolute -bottom-1 right-0 z-[3] max-w-[62%] rounded-[14px] border border-sand-line bg-paper px-3.5 py-2.5 text-sm font-semibold leading-snug text-ink no-underline shadow-[0_10px_24px_rgba(32,36,31,0.14)] transition-colors hover:border-olive sm:-right-3"
            data-testid="hero-alfalah-label"
          >
            Akan rilis: Website SMKS Al-Falah
          </a>
        </div>
      </div>
    </section>
  );
};

import React from "react";
import { Terminal } from "./Terminal";
import { HERO, SOCIALS, IDENTITY, waLink } from "../data/portfolio";
import atapBeranda from "../assets/portfolio/atap-beranda.webp";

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
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 pb-14 pt-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] lg:gap-x-14 lg:pt-9">
        {/* Teks utama */}
        <div className="order-1 min-w-0">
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
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-xl border-[1.5px] border-olive px-6 py-[14px] text-center text-base font-semibold text-olive no-underline transition-colors hover:bg-olive hover:text-rice"
              data-testid="hero-contact-btn"
            >
              Let's Work Together
            </a>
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

        {/* Foto profil + HP Atap */}
        <div className="relative order-2 mx-auto w-full max-w-[420px] min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:self-center">
          <div className="relative pb-10 pl-10">
            <img
              src={IDENTITY.avatarUrl}
              alt={`Foto ${IDENTITY.name}`}
              width="896"
              height="896"
              fetchPriority="high"
              className="block aspect-[4/5] w-full rounded-[28px] bg-[#D3D6C3] object-cover"
            />
            <img
              src={atapBeranda}
              alt="Layar beranda aplikasi kasir Atap buatan saya"
              width="720"
              height="1600"
              className="absolute bottom-0 left-0 block w-[34%] -rotate-[5deg] rounded-[18px] border-[5px] border-ink shadow-[0_18px_40px_rgba(32,36,31,0.25)] motion-reduce:rotate-0"
            />
          </div>
          <a
            href="#project-alfalah"
            onClick={scrollToId("project-alfalah")}
            className="absolute -top-3 right-0 max-w-[80%] rounded-[14px] border border-sand-line bg-paper px-3.5 py-2.5 text-sm font-semibold leading-snug text-ink no-underline shadow-[0_10px_24px_rgba(32,36,31,0.12)] transition-colors hover:border-olive sm:-right-3"
            data-testid="hero-alfalah-label"
          >
            Akan rilis: Website SMKS Al-Falah
          </a>
        </div>

        {/* Terminal */}
        <div className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
          <Terminal />
        </div>
      </div>
    </section>
  );
};

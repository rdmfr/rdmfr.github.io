import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { IDENTITY, NAV_LINKS, waLink } from "../data/portfolio";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const Logo = ({ onClick }) => (
  <a
    href="#home"
    onClick={onClick}
    className="flex shrink-0 items-center gap-2.5 text-ink no-underline"
    data-testid="nav-logo"
  >
    <span aria-hidden="true" className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-olive font-display text-base font-bold text-rice">
      Rd
    </span>
    <span className="text-[17px] font-bold tracking-[1px]">{IDENTITY.logo}</span>
    <span className="sr-only">, kembali ke atas</span>
  </a>
);

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-rice/95 shadow-[0_1px_0_#DADCCB] backdrop-blur" : "bg-rice"
      }`}
      data-testid="navbar"
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:py-[18px]" aria-label="Navigasi utama">
        <Logo onClick={go("home")} />

        <ul className="m-0 hidden list-none items-center gap-5 p-0 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className="whitespace-nowrap text-[15px] font-medium text-olive no-underline transition-colors hover:text-turmeric-deep"
                data-testid={`nav-link-${l.id}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden whitespace-nowrap rounded-full bg-olive px-5 py-[11px] text-[15px] font-semibold text-rice no-underline transition-colors hover:bg-[#344A37] lg:inline-block"
          data-testid="nav-hire-btn"
        >
          Let's Work Together
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-sand-line bg-paper text-ink lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          data-testid="nav-mobile-toggle"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-rice px-5 pb-10 lg:hidden"
          data-testid="nav-mobile-drawer"
        >
          <ul className="m-0 list-none p-0">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className="block border-b border-sand-line py-4 font-display text-[28px] font-bold text-ink no-underline"
                  data-testid={`nav-mobile-link-${l.id}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-xl bg-olive px-5 py-4 text-center text-base font-semibold text-rice no-underline"
            data-testid="nav-mobile-hire-btn"
          >
            Let's Work Together
          </a>
        </div>
      )}
    </header>
  );
};

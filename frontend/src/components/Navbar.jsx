import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "../data/portfolio";

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollTo(id), open ? 260 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "glass border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "border-b border-transparent"
        }`}
        data-testid="navbar"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => go("home")}
            className="group flex items-center gap-2 font-mono text-lg font-bold tracking-tight text-white"
            data-testid="nav-logo"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {IDENTITY.logo}
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group relative rounded-full px-4 py-2 text-sm text-zinc-400 transition-colors duration-200 hover:text-white"
                data-testid={`nav-link-${l.id}`}
              >
                <span className="mr-1 font-mono text-[10px] text-indigo-400/70">{l.index}</span>
                {l.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              onClick={() => go("contact")}
              className="group inline-flex items-center gap-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-200 transition-colors duration-200 hover:border-indigo-400 hover:bg-indigo-500/20 hover:text-white"
              data-testid="nav-hire-btn"
            >
              Let's Work Together
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            data-testid="nav-mobile-toggle"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center px-6 md:hidden glass"
            data-testid="nav-mobile-drawer"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i }}
                  onClick={() => go(l.id)}
                  className="flex items-baseline gap-3 border-b border-white/[0.06] py-4 text-left text-3xl font-semibold tracking-tight text-white"
                  data-testid={`nav-mobile-link-${l.id}`}
                >
                  <span className="font-mono text-sm text-indigo-400">{l.index}</span>
                  {l.label}
                </motion.button>
              ))}
              <button
                onClick={() => go("contact")}
                className="mt-6 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-5 py-3 text-base font-medium text-indigo-200"
                data-testid="nav-mobile-hire-btn"
              >
                Let's Work Together
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

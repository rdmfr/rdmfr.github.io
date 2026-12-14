import React from "react";
import { IDENTITY } from "../data/portfolio";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-sand-line" data-testid="footer">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-5 pb-24 pt-8 text-sm text-ink-muted sm:px-6 sm:pb-10">
        <p className="m-0">
          <span className="font-bold tracking-[1px] text-ink">{IDENTITY.logo}</span>
          &nbsp;&nbsp;Designed &amp; Built by {IDENTITY.name}
        </p>
        <p className="m-0">
          © {year} {IDENTITY.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
};

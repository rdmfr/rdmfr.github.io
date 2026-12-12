import React, { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { SOCIALS, IDENTITY } from "../data/portfolio";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const BANNER = [
  "RDMFR ~ portfolio v1.0",
  "Type 'help' to list available commands.",
];

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  about      → siapa saya",
    "  stack      → tech stack utama",
    "  projects   → featured projects",
    "  contact    → cara menghubungi",
    "  social     → link sosial",
    "  clear      → bersihkan terminal",
  ],
  about: () => [
    `${IDENTITY.fullName}`,
    `${IDENTITY.role}`,
    IDENTITY.positioning,
  ],
  stack: () => [
    "frontend : React, JavaScript, Tailwind CSS",
    "backend  : PHP, Laravel, Python, REST API",
    "database : MySQL, SQLite",
    "data/ai  : Pandas, NumPy, Scikit-learn, PyTorch",
  ],
  projects: () => {
    scrollTo("projects");
    return ["Membuka Featured Projects...", "→ Website SMKS Al-Falah, Atap, OmniPOS ERP, Moment, SkolaOne, Website Sekolah, BERT, RdCloth"];
  },
  contact: () => {
    scrollTo("contact");
    return ["Membuka contact section...", `email: ${SOCIALS.email}`];
  },
  social: () => [
    `github   : ${SOCIALS.github}`,
    `linkedin : ${SOCIALS.linkedin}`,
    `whatsapp : wa.me/${SOCIALS.whatsapp}`,
    `email    : ${SOCIALS.email}`,
  ],
};

export const Terminal = () => {
  const [lines, setLines] = useState(BANNER.map((t) => ({ type: "sys", text: t })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [...h, raw]);
    setHIdx(-1);
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const next = [{ type: "cmd", text: raw }];
    const fn = COMMANDS[cmd];
    if (fn) {
      fn().forEach((t) => next.push({ type: "out", text: t }));
    } else {
      next.push({ type: "err", text: `command not found: ${cmd} — type 'help'` });
    }
    setLines((prev) => [...prev, ...next]);
  };

  const onKey = (e) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const idx = hIdx < 0 ? history.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(idx);
      setInput(history[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIdx < 0) return;
      const idx = hIdx + 1;
      if (idx >= history.length) { setHIdx(-1); setInput(""); }
      else { setHIdx(idx); setInput(history[idx]); }
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(SOCIALS.email);
    toast.success("Email disalin ke clipboard", { description: SOCIALS.email });
  };

  return (
    <div
      className="w-full max-w-[560px] overflow-hidden rounded-2xl bg-ink font-mono focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-turmeric-deep text-[13px] text-sand sm:text-sm"
      onClick={() => inputRef.current?.focus()}
      data-testid="hero-terminal"
    >
      <div className="flex items-center gap-1.5 bg-[#2A372D] px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#D08A6A]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#D9B86A]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-olive-light" aria-hidden="true" />
        <span className="ml-2 truncate text-xs text-[#A9B5A6]">rdmfr@portfolio: ~/terminal.sh</span>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); copyEmail(); }}
          className="relative ml-auto shrink-0 whitespace-nowrap rounded-md border border-[#5B6A5D] px-2 py-0.5 after:absolute after:-inset-x-1 after:-inset-y-[11px] after:content-[''] text-xs text-turmeric-light transition-colors hover:border-turmeric-light"
          data-testid="terminal-copy-email"
        >
          copy email
        </button>
      </div>
      <div ref={bodyRef} className="h-[200px] overflow-y-auto px-4 py-3.5 leading-[1.7] sm:h-[220px]" role="log" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.type === "cmd" && (
              <span><span className="text-olive-light">➜ ~</span> <span className="text-rice">{l.text}</span></span>
            )}
            {l.type === "out" && <span className="text-sand">{l.text}</span>}
            {l.type === "sys" && <span className={i === 0 ? "text-turmeric-light" : "text-sand"}>{l.text}</span>}
            {l.type === "err" && <span className="text-[#E8A48A]">{l.text}</span>}
          </div>
        ))}
        <div className="flex items-center">
          <span className="mr-2 text-olive-light">➜ ~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            className="min-w-0 flex-1 bg-transparent text-base text-rice sm:text-sm caret-turmeric-light outline-none placeholder:text-[#8E9A8C]"
            placeholder="type 'help'"
            aria-label="Terminal input"
            spellCheck={false}
            autoComplete="off"
            data-testid="terminal-input"
          />
        </div>
      </div>
    </div>
  );
};

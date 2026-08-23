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
    `${IDENTITY.name}`,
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
    return ["Membuka Featured Projects...", "→ OmniPOS ERP, BERT, Moment, SkolaOne, Sekolah, RdCloth"];
  },
  contact: () => {
    scrollTo("contact");
    return ["Membuka contact section...", `email: ${SOCIALS.email}`];
  },
  social: () => [
    `github  : ${SOCIALS.github}`,
    `email   : ${SOCIALS.email}`,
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
      className="w-full rounded-xl border border-white/10 bg-[#07090e] font-mono text-xs shadow-2xl sm:text-sm"
      onClick={() => inputRef.current?.focus()}
      data-testid="hero-terminal"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-zinc-500">rdmfr@portfolio: ~/terminal.sh</span>
        <button
          onClick={(e) => { e.stopPropagation(); copyEmail(); }}
          className="ml-auto rounded border border-white/10 px-2 py-0.5 text-[10px] text-zinc-400 transition-colors hover:border-indigo-400/50 hover:text-indigo-300"
          data-testid="terminal-copy-email"
        >
          copy email
        </button>
      </div>
      <div ref={bodyRef} className="h-[300px] overflow-y-auto p-4 leading-relaxed sm:h-[340px]">
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.type === "cmd" && (
              <span><span className="text-emerald-400">➜</span> <span className="text-cyan-400">~</span> <span className="text-zinc-200">{l.text}</span></span>
            )}
            {l.type === "out" && <span className="text-zinc-400">{l.text}</span>}
            {l.type === "sys" && <span className="text-indigo-300/80">{l.text}</span>}
            {l.type === "err" && <span className="text-rose-400">{l.text}</span>}
          </div>
        ))}
        <div className="flex items-center">
          <span className="text-emerald-400">➜</span>
          <span className="mx-1 text-cyan-400">~</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            className="flex-1 bg-transparent text-zinc-100 caret-indigo-400 outline-none"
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

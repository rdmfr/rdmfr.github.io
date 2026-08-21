# PRD — M. Fadhilatur Ramadhan (RDMFR) Portfolio

## Original Problem Statement
Modern personal developer portfolio for M. Fadhilatur Ramadhan — Full Stack Web Developer & Digital Product Builder. Dark-mode, premium, futuristic-but-restrained, React Bits-style motion, Bahasa Indonesia primary. Must feel like an active builder's site, not an AI template. Anti-fabrication rules (no fake experience/testimonials/clients/stats/links).

## Architecture
- Frontend: React (CRA + CRACO) + Tailwind + Framer Motion + Lenis (smooth scroll) + Sonner (toasts) + Recharts + lucide-react.
- Backend: FastAPI + MongoDB. Endpoints: `/api/contact` (stores + emails via Emergent Resend), `/api/github` (live GitHub telemetry for user `Rdmfr`, cached).
- Data-driven: all content in `frontend/src/data/portfolio.js` (easy to edit / add projects).

## User Choices
- Social links: placeholders (editable).
- GitHub: auto-fetch live (username Rdmfr).
- Contact: real email sending (Resend).
- Project images: generated professional mockups.

## Implemented (2026-06)
- Sticky glass navbar w/ scroll state + mobile drawer; numbered nav.
- Kinetic hero (SplitText reveal) + interactive Live Developer Terminal (help/about/stack/projects/contact/social/clear).
- Editorial marquee; About + safe stats; filterable Tech Stack matrix.
- Featured Projects (OmniPOS, Elden Ring Sentiment Analysis, RdCloth) w/ SpotlightCards + rich case-study modal (Problem/Solution/Process/Challenges/Result/Architecture) + Recharts viz (illustrative) for the ML project.
- Services (numbered), Digital Products Lab + Currently Building, Experience timeline (placeholders), live GitHub Activity, Teaching & Sharing, Contact form (Resend), footer w/ auto year.
- Accessibility: semantic sections, focus states, reduced-motion support, alt text. SEO: title/description/OG meta.

## Backlog / Remaining
- P1: Replace placeholder socials + real OWNER_EMAIL; add real project links/screenshots when available.
- P2: Light-mode toggle; real GitHub contribution graph; blog/articles content.

## Next Tasks
- Await user's real links + owner email.

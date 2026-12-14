import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { SectionHeading, Reveal } from "./Primitives";
import { SECTIONS, SOCIALS } from "../data/portfolio";
import { GITHUB_FALLBACK, REPO_DESCRIPTIONS } from "../data/githubFallback";

const GITHUB_USERNAME = "Rdmfr";
const CACHE_KEY = "gh-activity-v1";

const getJSON = async (url) => {
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json();
};

const fetchGitHubActivity = async () => {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) return JSON.parse(cached);

  const [profile, repos] = await Promise.all([
    getJSON(`https://api.github.com/users/${GITHUB_USERNAME}`),
    getJSON(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`),
  ]);
  const topRepos = repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => (b.pushed_at || "").localeCompare(a.pushed_at || ""))
    .slice(0, 6);

  const data = {
    profile: { public_repos: profile.public_repos, followers: profile.followers, following: profile.following },
    stats: { total_stars: repos.reduce((total, repo) => total + repo.stargazers_count, 0) },
    repos: topRepos.map((repo) => ({
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      pushed_at: repo.pushed_at,
    })),
  };
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (_) { /* storage penuh/diblokir */ }
  return data;
};

const timeAgo = (iso) => {
  if (!iso) return "";
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 3600) return `${Math.max(1, Math.floor(d / 60))}m ago`;
  if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
  if (d < 2592000) return `${Math.floor(d / 86400)}d ago`;
  return `${Math.floor(d / 2592000)}mo ago`;
};

export const GitHubActivity = () => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | live | fallback

  useEffect(() => {
    let alive = true;
    fetchGitHubActivity()
      .then((result) => { if (alive) { setData(result); setStatus("live"); } })
      .catch(() => { if (alive) { setData(GITHUB_FALLBACK); setStatus("fallback"); } });
    return () => { alive = false; };
  }, []);

  return (
    <section id="github" className="min-w-0 flex-[1_1_460px]">
      <SectionHeading
        section={SECTIONS.github}
        title="Currently Building"
        subtitle="Repository publik terbaru, ditarik langsung secara live dari GitHub."
      />

      {status === "loading" && (
        <p className="m-0 mt-4 flex items-center gap-2 text-sm text-ink-muted" data-testid="github-loading">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Mengambil data dari GitHub...
        </p>
      )}

      {data && (
        <Reveal className="mt-4">
          {status === "fallback" && (
            <p className="m-0 mb-3 text-xs text-ink-muted" data-testid="github-fallback-note">
              Data tersimpan per {GITHUB_FALLBACK.snapshotAt} (GitHub API sedang tidak bisa diakses).{" "}
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-olive underline">
                Lihat profil GitHub
              </a>
            </p>
          )}
          <dl className="m-0 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { label: "Public Repos", value: data.profile.public_repos },
              { label: "Total Stars", value: data.stats.total_stars },
              { label: "Followers", value: data.profile.followers },
              { label: "Following", value: data.profile.following },
            ].map((m) => (
              <div key={m.label} className="flex flex-col-reverse rounded-xl bg-rice p-3 text-center" data-testid={`github-stat-${m.label.replace(/\s+/g, "-").toLowerCase()}`}>
                <dt className="text-xs text-ink-muted">{m.label}</dt>
                <dd className="m-0 font-display text-2xl font-bold text-olive">{m.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-2.5 p-0 sm:grid-cols-2">
            {data.repos.map((r, i) => (
              <li key={r.name}>
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-xl border border-sand-line bg-rice px-3.5 py-3 text-ink no-underline transition-colors hover:border-olive"
                  data-testid={`github-repo-${i}`}
                >
                  <p className="m-0 truncate text-[15px] font-bold">{r.name}</p>
                  <p className="m-0 mt-0.5 line-clamp-2 text-[13px] text-ink-soft">{r.description || REPO_DESCRIPTIONS[r.name] || "No description provided."}</p>
                  <p className="m-0 mt-1.5 text-xs text-ink-muted">
                    {[r.language, r.stars ? `★ ${r.stars}` : null, timeAgo(r.pushed_at)].filter(Boolean).join(", ")}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
};

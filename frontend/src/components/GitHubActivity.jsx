import React, { useEffect, useState } from "react";
import axios from "axios";
import { Star, GitFork, ExternalLink, Github, Loader2, AlertCircle } from "lucide-react";
import { SectionHeading, Reveal } from "./Primitives";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const GITHUB_USERNAME = "Rdmfr";

const fetchGitHubActivity = async () => {
  if (process.env.REACT_APP_BACKEND_URL) {
    const { data } = await axios.get(`${API}/github`);
    return data;
  }

  const [profileResponse, reposResponse] = await Promise.all([
    axios.get(`https://api.github.com/users/${GITHUB_USERNAME}`),
    axios.get(`https://api.github.com/users/${GITHUB_USERNAME}/repos`, {
      params: { sort: "pushed", per_page: 100 },
    }),
  ]);
  const repos = reposResponse.data;
  const topRepos = repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => (b.pushed_at || "").localeCompare(a.pushed_at || ""))
    .slice(0, 6);

  return {
    profile: profileResponse.data,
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
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let alive = true;
    fetchGitHubActivity()
      .then((r) => { if (alive) { setData(r.data); setStatus("ok"); } })
      .catch(() => { if (alive) setStatus("error"); });
    return () => { alive = false; };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionHeading
        index="07"
        kicker="GITHUB ACTIVITY"
        title="Currently Building"
        subtitle="Repository publik terbaru, ditarik langsung secara live dari GitHub."
      />

      {status === "loading" && (
        <div className="flex items-center gap-3 text-sm text-zinc-500" data-testid="github-loading">
          <Loader2 className="h-4 w-4 animate-spin" /> Mengambil data dari GitHub...
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm text-zinc-400" data-testid="github-error">
          <AlertCircle className="h-4 w-4 text-amber-400" />
          Tidak dapat memuat data GitHub saat ini.
          <a href="https://github.com/Rdmfr" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">
            Lihat profil →
          </a>
        </div>
      )}

      {status === "ok" && data && (
        <>
          <Reveal>
            <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Public Repos", value: data.profile.public_repos },
                { label: "Total Stars", value: data.stats.total_stars },
                { label: "Followers", value: data.profile.followers },
                { label: "Following", value: data.profile.following },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5" data-testid={`github-stat-${m.label.replace(/\s+/g, "-").toLowerCase()}`}>
                  <div className="font-mono text-3xl font-bold text-white">{m.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{m.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.repos.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.05}>
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors duration-200 hover:border-indigo-500/40"
                  data-testid={`github-repo-${i}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
                      <Github className="h-4 w-4 text-zinc-500" />
                      {r.name}
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-indigo-300" />
                  </div>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                    {r.description || "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
                    {r.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-indigo-400" />
                        {r.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1"><Star className="h-3 w-3" />{r.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{r.forks}</span>
                    <span className="ml-auto font-mono text-[10px]">{timeAgo(r.pushed_at)}</span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

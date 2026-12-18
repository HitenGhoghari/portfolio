import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, Clock3, Code2, ExternalLink, GitFork, Github, RefreshCw, Star } from "lucide-react";
import { PROFILE } from "./data/portfolio.js";
import { PROJECTS } from "./data/projects.js";

const USERNAME = PROFILE.githubUsername;
const API = "https://api.github.com";

function relativeDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000));
  if (days === 0) return "Updated today";
  if (days === 1) return "Updated yesterday";
  if (days < 30) return `Updated ${days} days ago`;
  if (days < 365) return `Updated ${Math.floor(days / 30)} months ago`;
  return `Updated ${Math.floor(days / 365)} years ago`;
}

export default function GitHubObservatory() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("updated");
  const [lastFetched, setLastFetched] = useState(null);
  const controllerRef = useRef(null);

  const loadGitHub = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setError("");
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`${API}/users/${USERNAME}`, { headers, signal: controller.signal }),
        fetch(`${API}/users/${USERNAME}/repos?type=owner&sort=updated&per_page=100`, {
          headers,
          signal: controller.signal
        })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) {
        const failed = !profileResponse.ok ? profileResponse : reposResponse;
        if (failed.status === 403 || failed.status === 429) {
          throw new Error("GitHub's public REST API rate limit has been reached. You can still inspect the verified project repositories directly below.");
        }
        if (failed.status === 404) throw new Error("The GitHub profile could not be found.");
        throw new Error(`GitHub returned an error (${failed.status}). Please retry shortly.`);
      }
      const [profileData, repoData] = await Promise.all([profileResponse.json(), reposResponse.json()]);
      setProfile(profileData);
      setRepos(Array.isArray(repoData) ? repoData.filter((repo) => !repo.fork) : []);
      setLastFetched(new Date());
      setStatus("success");
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message || "Unable to load live GitHub data right now.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadGitHub();
    return () => controllerRef.current?.abort();
  }, [loadGitHub]);

  const languageSummary = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      if (!repo.language) return;
      counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
    });
    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    if (!total) return [];
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100)
      }));
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const filtered = repos.filter((repo) => {
      const haystack = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });
    return [...filtered].sort((a, b) => {
      if (sort === "stars") return b.stargazers_count - a.stargazers_count;
      if (sort === "name") return a.name.localeCompare(b.name);
      return new Date(b.updated_at) - new Date(a.updated_at);
    });
  }, [repos, query, sort]);

  const visibleRepos = useMemo(() => filteredRepos.slice(0, 6), [filteredRepos]);

  return (
    <section className="section observatory-section" id="observatory">
      <div className="section-intro observatory-intro">
        <h2 className="section-heading">
          A live window
          <br />
          <em>into my GitHub.</em>
        </h2>
        <div className="observatory-intro-copy">
          <p>
            Public repository telemetry retrieved directly from GitHub&apos;s REST API—no fabricated stars, commit counts, or simulated metrics.
          </p>
          <a className="inline-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            Open GitHub profile <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="observatory-panel">
        <div className="observatory-topline">
          <div className="observatory-account">
            <span className="github-orbit-icon" aria-hidden="true">
              <Github size={19} />
            </span>
            <div>
              <strong>@{USERNAME}</strong>
              <small>VERIFIED PUBLIC GITHUB API</small>
            </div>
          </div>
          <button
            type="button"
            className="observatory-refresh"
            onClick={loadGitHub}
            disabled={status === "loading"}
            aria-label="Refresh GitHub repository data"
          >
            <RefreshCw size={14} className={status === "loading" ? "spin-icon" : ""} aria-hidden="true" />
            Refresh
          </button>
        </div>

        {status === "loading" && !profile ? (
          <div className="observatory-state" aria-live="polite">
            <span className="loading-orbit" aria-hidden="true" />
            <p>Connecting to GitHub REST API…</p>
          </div>
        ) : status === "error" && !profile ? (
          <div className="observatory-state observatory-error" aria-live="polite">
            <AlertCircle size={22} aria-hidden="true" />
            <p>{error}</p>
            <button type="button" onClick={loadGitHub}>
              Try again
            </button>
            <div className="observatory-fallback-links">
              {PROJECTS.map((p) => (
                <a key={p.slug} href={p.repo} target="_blank" rel="noopener noreferrer">
                  {p.title} <ExternalLink size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <>
            {status === "error" && error && (
              <div className="observatory-inline-error" role="status">
                <span>
                  <AlertCircle size={15} aria-hidden="true" />
                  {error}
                </span>
                <button type="button" onClick={loadGitHub}>
                  Retry
                </button>
              </div>
            )}
            <div className="observatory-stats">
              <div>
                <strong>{profile?.public_repos ?? repos.length}</strong>
                <span>PUBLIC REPOSITORIES</span>
              </div>
              <div>
                <strong>{profile?.followers ?? "—"}</strong>
                <span>FOLLOWERS</span>
              </div>
              <div>
                <strong>{repos.length}</strong>
                <span>ORIGINAL REPOS</span>
              </div>
              <div>
                <strong>{profile?.public_gists ?? "—"}</strong>
                <span>PUBLIC GISTS</span>
              </div>
            </div>

            {languageSummary.length > 0 && (
              <div className="observatory-languages" aria-label="Primary repository languages">
                <div className="language-head">
                  <span>PRIMARY LANGUAGES (BY ORIGINAL REPOSITORY COUNT)</span>
                  <span>{repos.length} REPOS SCANNED</span>
                </div>
                <div className="language-pills">
                  {languageSummary.map((lang) => (
                    <span className="language-pill" key={lang.name}>
                      <i aria-hidden="true" />
                      <strong>{lang.name}</strong>
                      <small>
                        {lang.count} ({lang.pct}%)
                      </small>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="repo-toolbar">
              <div className="repo-search-wrap">
                <Code2 size={15} aria-hidden="true" />
                <input
                  id="github-repo-filter"
                  name="repoFilter"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter repositories by name, language, or note…"
                  aria-label="Filter repositories"
                />
              </div>
              <label className="repo-sort-label">
                SORT
                <select
                  id="github-repo-sort"
                  name="repoSort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Sort repositories"
                >
                  <option value="updated">Recently updated</option>
                  <option value="stars">Most stars</option>
                  <option value="name">Name A–Z</option>
                </select>
              </label>
            </div>

            {visibleRepos.length ? (
              <div className="repo-grid">
                {visibleRepos.map((repo, index) => (
                  <motion.a
                    className="repo-card"
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04, duration: 0.35 }}
                  >
                    <div className="repo-card-head">
                      <span className="repo-name">{repo.name}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </div>
                    <p>{repo.description || "Public repository hosted on GitHub—open to inspect files and documentation."}</p>
                    <div className="repo-meta">
                      {repo.language && (
                        <span className="repo-language">
                          <i aria-hidden="true" />
                          {repo.language}
                        </span>
                      )}
                      <span>
                        <Star size={12} aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span>
                        <GitFork size={12} aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                      <span className="repo-updated">
                        <Clock3 size={12} aria-hidden="true" />
                        {relativeDate(repo.updated_at)}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <p className="repo-empty">No repositories match that filter.</p>
            )}

            <div className="observatory-footnote">
              <span>
                SHOWING {visibleRepos.length} OF {filteredRepos.length} MATCHING REPOSITORIES
              </span>
              <span>
                {lastFetched
                  ? `LAST SYNC ${lastFetched.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                  : "LIVE DATA"}
              </span>
            </div>
          </>
        )}
      </div>
      <p className="observatory-disclaimer">
        Repository telemetry is fetched unauthenticated from GitHub&apos;s public API. Private repositories and contribution graphs are intentionally excluded.
      </p>
    </section>
  );
}

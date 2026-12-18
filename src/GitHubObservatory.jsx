import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, GitFork, Star, RefreshCw, Code2, Clock3, AlertCircle } from "lucide-react";

const USERNAME = "HitenGhoghari";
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

  const loadGitHub = useCallback(async (signal) => {
    setStatus("loading");
    setError("");
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`${API}/users/${USERNAME}`, { headers, signal }),
        fetch(`${API}/users/${USERNAME}/repos?type=owner&sort=updated&per_page=100`, { headers, signal })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) {
        const failed = !profileResponse.ok ? profileResponse : reposResponse;
        if (failed.status === 403 || failed.status === 429) {
          throw new Error("GitHub's public API rate limit has been reached. Please try again in a little while.");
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
      setError(err.message || "Unable to load GitHub data.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadGitHub(controller.signal);
    return () => controller.abort();
  }, [loadGitHub]);

  const visibleRepos = useMemo(() => {
    const filtered = repos.filter((repo) => {
      const haystack = `${repo.name} ${repo.description || ""} ${repo.language || ""}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });
    return [...filtered].sort((a, b) => {
      if (sort === "stars") return b.stargazers_count - a.stargazers_count;
      if (sort === "name") return a.name.localeCompare(b.name);
      return new Date(b.updated_at) - new Date(a.updated_at);
    }).slice(0, 6);
  }, [repos, query, sort]);

  const refresh = () => {
    const controller = new AbortController();
    loadGitHub(controller.signal);
  };

  return (
    <section className="section observatory-section" id="observatory">
      <div className="section-label"><span>04</span><i /> DEVELOPER OBSERVATORY</div>
      <div className="section-intro observatory-intro">
        <h2 className="section-heading">A live window<br /><em>into my GitHub.</em></h2>
        <div className="observatory-intro-copy">
          <p>Public repository information, fetched directly from GitHub. A snapshot of what I've built, explored and shared.</p>
          <a className="inline-link" href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">Open GitHub profile <ExternalLink size={14} /></a>
        </div>
      </div>

      <div className="observatory-panel">
        <div className="observatory-topline">
          <div className="observatory-account"><span className="github-orbit-icon"><Github size={19} /></span><div><strong>@{USERNAME}</strong><small>PUBLIC PROFILE DATA</small></div></div>
          <button className="observatory-refresh" onClick={refresh} disabled={status === "loading"} aria-label="Refresh GitHub data"><RefreshCw size={14} className={status === "loading" ? "spin-icon" : ""} /> Refresh</button>
        </div>

        {status === "loading" && !profile ? (
          <div className="observatory-state"><span className="loading-orbit" /><p>Establishing connection to GitHub…</p></div>
        ) : status === "error" && !profile ? (
          <div className="observatory-state observatory-error"><AlertCircle size={22} /><p>{error}</p><button onClick={refresh}>Try again</button></div>
        ) : (
          <>
            <div className="observatory-stats">
              <div><strong>{profile?.public_repos ?? repos.length}</strong><span>PUBLIC REPOSITORIES</span></div>
              <div><strong>{profile?.followers ?? "—"}</strong><span>FOLLOWERS</span></div>
              <div><strong>{repos.length}</strong><span>ORIGINAL REPOS LOADED</span></div>
              <div><strong>{profile?.public_gists ?? "—"}</strong><span>PUBLIC GISTS</span></div>
            </div>
            <div className="repo-toolbar">
              <div className="repo-search-wrap"><Code2 size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter repositories…" aria-label="Filter repositories" /></div>
              <label className="repo-sort-label">SORT <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort repositories"><option value="updated">Recently updated</option><option value="stars">Most stars</option><option value="name">Name A–Z</option></select></label>
            </div>
            {visibleRepos.length ? (
              <div className="repo-grid">
                {visibleRepos.map((repo, index) => (
                  <motion.a className="repo-card" key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045 }}>
                    <div className="repo-card-head"><span className="repo-name">{repo.name}</span><ExternalLink size={14} /></div>
                    <p>{repo.description || "No description has been added to this repository yet."}</p>
                    <div className="repo-meta">
                      {repo.language && <span className="repo-language"><i />{repo.language}</span>}
                      <span><Star size={12} />{repo.stargazers_count}</span>
                      <span><GitFork size={12} />{repo.forks_count}</span>
                      <span className="repo-updated"><Clock3 size={11} />{relativeDate(repo.updated_at)}</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : <p className="repo-empty">No repositories match that filter.</p>}
            <div className="observatory-footnote">
              <span>{lastFetched ? `LAST SYNC ${lastFetched.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "LIVE DATA"}</span>
              <span>PUBLIC GITHUB REST API · NON-FORK REPOSITORIES</span>
            </div>
          </>
        )}
      </div>
      <p className="observatory-disclaimer">Repository information is fetched live from GitHub. Contribution history and private repository data are intentionally not displayed.</p>
    </section>
  );
}

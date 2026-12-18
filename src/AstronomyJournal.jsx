import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Orbit, RefreshCw, Search, Telescope, Waves, Brain, Landmark, Sparkles, ExternalLink, BookOpen } from "lucide-react";

const NASA_API = "https://images-api.nasa.gov/search";
const topics = [
  { id: "black hole", label: "Black holes", icon: Orbit, description: "Extreme gravity, event horizons and the way massive objects bend light." },
  { id: "galaxy", label: "Galaxies", icon: Sparkles, description: "Vast star systems, cosmic structure and the evolution of galaxies." },
  { id: "neutron star", label: "Neutron stars", icon: Telescope, description: "Dense stellar remnants and some of the most energetic objects known." },
  { id: "nebula", label: "Nebulae", icon: Compass, description: "Clouds of gas and dust where stars form and stellar lives leave traces." }
];

function nasaDetailsUrl(id) {
  return `https://images.nasa.gov/details/${encodeURIComponent(id)}`;
}

export default function AstronomyJournal() {
  const [activeTopic, setActiveTopic] = useState("black hole");
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("black hole");
  const [refreshTick, setRefreshTick] = useState(0);

  const loadImages = useCallback(async (term, signal) => {
    setStatus("loading");
    setError("");
    try {
      const params = new URLSearchParams({ q: term, media_type: "image", page_size: "12" });
      const response = await fetch(`${NASA_API}?${params.toString()}`, { signal });
      if (!response.ok) throw new Error(`NASA Images returned an error (${response.status}).`);
      const payload = await response.json();
      const results = (payload?.collection?.items || []).map((item) => {
        const data = item?.data?.[0];
        const imageLink = (item?.links || []).find((link) => link.render === "image") || (item?.links || [])[0];
        if (!data || !imageLink?.href || data.media_type !== "image") return null;
        return {
          id: data.nasa_id,
          title: data.title || "Untitled NASA image",
          description: data.description || "Open the NASA record to read the full image description.",
          date: data.date_created,
          center: data.center || "NASA",
          credit: data.photographer || data.secondary_creator || data.center || "NASA",
          image: imageLink.href.replace(/^http:/, "https:"),
          url: nasaDetailsUrl(data.nasa_id)
        };
      }).filter(Boolean);
      setItems(results);
      setStatus("success");
      if (!results.length) setError("No matching images were returned. Try another search term.");
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message || "Unable to reach the NASA Image and Video Library.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadImages(submittedQuery, controller.signal);
    return () => controller.abort();
  }, [submittedQuery, loadImages, refreshTick]);

  const featured = items[0];
  const gallery = useMemo(() => items.slice(1, 7), [items]);

  const chooseTopic = (topic) => {
    setActiveTopic(topic);
    setQuery("");
    setSubmittedQuery(topic);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;
    setActiveTopic("");
    setSubmittedQuery(term);
  };

  return (
    <section className="section astronomy-journal" id="astronomy-journal">
      <div className="section-label"><span>06</span><i /> THE CURIOSITY ARCHIVE</div>
      <div className="journal-heading-row">
        <div>
          <p className="journal-eyebrow">A PERSONAL ASTRONOMY JOURNAL</p>
          <h2 className="section-heading">The universe,<br /><em>one question at a time.</em></h2>
        </div>
        <p className="journal-intro">Astronomy is the subject I return to most. This is a small corner for the objects, images and questions that keep pulling me deeper.</p>
      </div>

      <div className="journal-featured-label"><span>LIVE IMAGE EXPLORER</span><span>NASA IMAGE AND VIDEO LIBRARY</span></div>
      <div className="journal-explorer">
        <aside className="journal-sidebar">
          <span className="journal-side-title">EXPLORE A SUBJECT</span>
          {topics.map(({ id, label, icon: Icon }) => (
            <button key={id} className={activeTopic === id ? "journal-topic active" : "journal-topic"} onClick={() => chooseTopic(id)}>
              <Icon size={16} strokeWidth={1.5} /><span>{label}</span><ArrowUpRight size={13} />
            </button>
          ))}
          <div className="journal-search-block">
            <span className="journal-side-title">FOLLOW A QUESTION</span>
            <form className="journal-search" onSubmit={submitSearch}>
              <Search size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. James Webb" aria-label="Search NASA image library" />
              <button type="submit" aria-label="Search NASA images"><ArrowUpRight size={15} /></button>
            </form>
          </div>
          <p className="journal-sidebar-note">Search results and image metadata are retrieved from NASA's public image library.</p>
        </aside>

        <div className="journal-results" aria-live="polite">
          <div className="journal-results-top"><span>{submittedQuery.toUpperCase()} / IMAGE RECORDS</span><button onClick={() => setRefreshTick((value) => value + 1)} disabled={status === "loading"}><RefreshCw size={13} className={status === "loading" ? "spin-icon" : ""} /> Refresh</button></div>
          {status === "loading" ? (
            <div className="journal-state"><span className="loading-orbit" /><p>Scanning the NASA image archive…</p></div>
          ) : status === "error" ? (
            <div className="journal-state journal-error"><p>{error}</p><button onClick={() => setRefreshTick((value) => value + 1)}>Try again</button></div>
          ) : featured ? (
            <>
              <a className="journal-featured-card" href={featured.url} target="_blank" rel="noreferrer">
                <img src={featured.image} alt={featured.title} loading="lazy" decoding="async" />
                <span className="journal-feature-overlay"><small>FEATURED IMAGE · {featured.center}</small><strong>{featured.title}</strong><span>View NASA record <ArrowUpRight size={14} /></span></span>
              </a>
              <div className="journal-feature-caption"><span>{featured.date ? new Date(featured.date).getFullYear() : "DATE NOT LISTED"} · IMAGE CREDIT: {featured.credit}</span><a href={featured.url} target="_blank" rel="noreferrer">SOURCE RECORD <ExternalLink size={12} /></a></div>
              <div className="journal-image-grid">
                {gallery.map((item) => (
                  <a className="journal-image-card" key={item.id} href={item.url} target="_blank" rel="noreferrer">
                    <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                    <span>{item.title}</span>
                    <small>{item.center} · NASA ARCHIVE</small>
                  </a>
                ))}
              </div>
              <p className="journal-credit-note">Images are served by NASA's Image and Video Library. Individual records may include third-party material; check each record's credit and usage notes before reuse.</p>
            </>
          ) : <div className="journal-state"><p>No images found for this search.</p></div>}
        </div>
      </div>

      <div className="curiosity-beyond">
        <div className="curiosity-beyond-heading"><span>THE WORLD IS BIGGER THAN ONE SUBJECT</span><p>Space is my deepest rabbit hole, but curiosity takes me elsewhere too.</p></div>
        <div className="curiosity-beyond-grid">
          <article><Waves size={19} /><h3>Deep ocean</h3><p>Life in extreme environments and the parts of Earth we are still learning to understand.</p></article>
          <article><Brain size={19} /><h3>Human mind</h3><p>Behaviour, perception, memory and the questions behind why people think and act as they do.</p></article>
          <article><Landmark size={19} /><h3>History & origins</h3><p>How places, inventions and everyday objects came to exist, and the stories behind them.</p></article>
          <article><BookOpen size={19} /><h3>How things work</h3><p>Following the thread from a simple question to the mechanisms and history underneath it.</p></article>
        </div>
      </div>
      <div className="journal-source-footer"><span>IMAGE SOURCE: NASA IMAGE AND VIDEO LIBRARY</span><a href="https://images.nasa.gov/" target="_blank" rel="noreferrer">Explore NASA archive <ExternalLink size={13} /></a></div>
    </section>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Compass,
  ExternalLink,
  Landmark,
  Orbit,
  RefreshCw,
  Search,
  Sparkles,
  Telescope,
  Waves,
  X
} from "lucide-react";

const NASA_API = "https://images-api.nasa.gov/search";

const topics = [
  { id: "black hole", label: "Black holes", icon: Orbit, description: "Event horizons, accretion disks, and gravitational lensing." },
  { id: "galaxy", label: "Galaxies", icon: Sparkles, description: "Vast star systems, galactic collisions, and deep-field structure." },
  { id: "neutron star", label: "Neutron stars", icon: Telescope, description: "Collapsed stellar cores and high-energy pulsars." },
  { id: "nebula", label: "Nebulae", icon: Compass, description: "Interstellar clouds of gas and dust where stars form." }
];

function nasaDetailsUrl(id) {
  return `https://images.nasa.gov/details/${encodeURIComponent(id)}`;
}

function safeYear(dateString) {
  if (!dateString) return "DATE NOT LISTED";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return "DATE NOT LISTED";
  return String(parsed.getFullYear());
}

export default function AstronomyJournal() {
  const [activeTopic, setActiveTopic] = useState("black hole");
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("black hole");
  const [refreshTick, setRefreshTick] = useState(0);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const closeBtnRef = useRef(null);

  const loadImages = useCallback(async (term, signal) => {
    setStatus("loading");
    setError("");
    try {
      const params = new URLSearchParams({ q: term, media_type: "image", page_size: "12" });
      const response = await fetch(`${NASA_API}?${params.toString()}`, { signal });
      if (!response.ok) throw new Error(`NASA Images returned an error (${response.status}).`);
      const payload = await response.json();
      const results = (payload?.collection?.items || [])
        .map((item) => {
          const data = item?.data?.[0];
          const imageLink =
            (item?.links || []).find((link) => link.render === "image") || (item?.links || [])[0];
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
        })
        .filter(Boolean);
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

  useEffect(() => {
    if (!selectedRecord) return;
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedRecord(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedRecord]);

  const featured = items[0];
  const gallery = useMemo(() => items.slice(1, 7), [items]);
  const currentTopicNote = topics.find((t) => t.id === activeTopic)?.description;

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
      <div className="section-label">
        <i aria-hidden="true" />
        06 · CURIOSITY &amp; OBSERVATORY JOURNAL
      </div>
      <div className="journal-heading-row">
        <div>
          <p className="journal-eyebrow">PERSONAL EXPLORATION ARCHIVE · NON-PROFESSIONAL HOBBY</p>
          <h2 className="section-heading">
            The universe,
            <br />
            <em>one question at a time.</em>
          </h2>
        </div>
        <p className="journal-intro">
          Astronomy is what pulls me outside work and coursework. Browse verified imagery straight from NASA&apos;s public archive or follow your own cosmic question.
        </p>
      </div>

      <div className="journal-featured-label">
        <span>LIVE IMAGE EXPLORER{currentTopicNote ? ` · ${currentTopicNote.toUpperCase()}` : ""}</span>
        <span>NASA IMAGE AND VIDEO LIBRARY</span>
      </div>

      <div className="journal-explorer">
        <aside className="journal-sidebar">
          <span className="journal-side-title">EXPLORE A SUBJECT</span>
          {topics.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              className={activeTopic === id ? "journal-topic active" : "journal-topic"}
              onClick={() => chooseTopic(id)}
            >
              <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          ))}

          <div className="journal-search-block">
            <span className="journal-side-title">FOLLOW A QUESTION</span>
            <form className="journal-search" onSubmit={submitSearch}>
              <Search size={15} aria-hidden="true" />
              <input
                id="nasa-archive-search"
                name="nasaQuery"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="e.g. James Webb, Sagittarius A*"
                aria-label="Search NASA image library"
              />
              <button type="submit" aria-label="Search NASA images">
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>
          </div>
          <p className="journal-sidebar-note">
            Click any image to read its NASA mission record inside the observatory or open the source archive.
          </p>
        </aside>

        <div className="journal-results" aria-live="polite">
          <div className="journal-results-top">
            <span>{submittedQuery.toUpperCase()} / IMAGE RECORDS</span>
            <button
              type="button"
              onClick={() => setRefreshTick((value) => value + 1)}
              disabled={status === "loading"}
            >
              <RefreshCw size={13} className={status === "loading" ? "spin-icon" : ""} aria-hidden="true" />
              Refresh
            </button>
          </div>

          {status === "loading" ? (
            <div className="journal-state">
              <span className="loading-orbit" aria-hidden="true" />
              <p>Scanning the NASA image archive…</p>
            </div>
          ) : status === "error" ? (
            <div className="journal-state journal-error">
              <p>{error}</p>
              <button type="button" onClick={() => setRefreshTick((value) => value + 1)}>
                Try again
              </button>
            </div>
          ) : featured ? (
            <>
              <button
                type="button"
                className="journal-featured-card"
                onClick={() => setSelectedRecord(featured)}
                aria-label={`Inspect featured NASA image: ${featured.title}`}
              >
                <img src={featured.image} alt={featured.title} loading="lazy" decoding="async" />
                <span className="journal-feature-overlay">
                  <small>FEATURED RECORD · {featured.center}</small>
                  <strong>{featured.title}</strong>
                  <span>
                    Inspect record <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </span>
              </button>

              <div className="journal-feature-caption">
                <span>
                  {safeYear(featured.date)} · CREDIT: {featured.credit}
                </span>
                <a href={featured.url} target="_blank" rel="noopener noreferrer">
                  NASA SOURCE RECORD <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>

              <div className="journal-image-grid">
                {gallery.map((item) => (
                  <button
                    type="button"
                    className="journal-image-card"
                    key={item.id}
                    onClick={() => setSelectedRecord(item)}
                    aria-label={`Inspect NASA image: ${item.title}`}
                  >
                    <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                    <span>{item.title}</span>
                    <small>{item.center} · NASA ARCHIVE</small>
                  </button>
                ))}
              </div>

              <p className="journal-credit-note">
                Images are served by NASA&apos;s public Image and Video Library. Check each record&apos;s credit and usage terms on nasa.gov before reuse.
              </p>
            </>
          ) : (
            <div className="journal-state">
              <p>No images found for this search.</p>
            </div>
          )}
        </div>
      </div>

      <div className="curiosity-beyond">
        <div className="curiosity-beyond-heading">
          <span>THE WORLD IS BIGGER THAN ONE SUBJECT</span>
          <p>Space is my deepest rabbit hole, though personal curiosity wanders widely.</p>
        </div>
        <div className="curiosity-beyond-grid">
          <article>
            <Waves size={19} aria-hidden="true" />
            <h3>Deep ocean</h3>
            <p>Life in extreme environments and the parts of Earth we are still mapping.</p>
          </article>
          <article>
            <Brain size={19} aria-hidden="true" />
            <h3>Human mind</h3>
            <p>Behaviour, perception, memory, and why people make the decisions they do.</p>
          </article>
          <article>
            <Landmark size={19} aria-hidden="true" />
            <h3>History &amp; origins</h3>
            <p>How places, tools, and scientific discoveries emerged from earlier ideas.</p>
          </article>
          <article>
            <BookOpen size={19} aria-hidden="true" />
            <h3>How things work</h3>
            <p>Following a simple observation down to the mechanisms underneath it.</p>
          </article>
        </div>
      </div>

      <div className="journal-source-footer">
        <span>IMAGE SOURCE: NASA IMAGE AND VIDEO LIBRARY</span>
        <a href="https://images.nasa.gov/" target="_blank" rel="noopener noreferrer">
          Explore NASA archive <ExternalLink size={13} aria-hidden="true" />
        </a>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedRecord && (
              <motion.div
                className="lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) setSelectedRecord(null);
                }}
              >
                <motion.div
                  className="lightbox-dialog nasa-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="nasa-modal-title"
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="lightbox-header">
                    <div>
                      <span id="nasa-modal-title">{selectedRecord.title}</span>
                      <small>
                        {selectedRecord.center} · {safeYear(selectedRecord.date)} · CREDIT: {selectedRecord.credit}
                      </small>
                    </div>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={() => setSelectedRecord(null)}
                      aria-label="Close NASA image details"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="lightbox-body nasa-modal-body">
                    <img src={selectedRecord.image} alt={selectedRecord.title} />
                    <p>{selectedRecord.description}</p>
                    <a className="button button-primary" href={selectedRecord.url} target="_blank" rel="noopener noreferrer">
                      Open full NASA record <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

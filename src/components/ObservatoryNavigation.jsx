import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ORBITAL_DESTINATIONS } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

function orbitalPosition(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = 50 + Math.cos(rad) * 35;
  const y = 50 + Math.sin(rad) * 40;
  return { x: `${x.toFixed(1)}%`, y: `${y.toFixed(1)}%` };
}

export default function ObservatoryNavigation({ onNavigate }) {
  const [activeDestination, setActiveDestination] = useState("about");
  const [hasInteracted, setHasInteracted] = useState(false);
  const manualLockUntilRef = useRef(0);

  useEffect(() => {
    const targets = ORBITAL_DESTINATIONS.map((d) => document.getElementById(d.id)).filter(Boolean);
    if (!targets.length) return;

    const updateActiveFromScroll = () => {
      if (Date.now() < manualLockUntilRef.current) return;
      const triggerY = window.innerHeight * 0.35;
      let currentId = targets[0].id;
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentId = el.id;
        }
      }
      setActiveDestination(currentId);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, []);

  const handleSelect = (event, id) => {
    event.preventDefault();
    manualLockUntilRef.current = Date.now() + 900;
    setActiveDestination(id);
    setHasInteracted(true);
    navigateTo(`#${id}`, onNavigate);
  };

  const activeObj = ORBITAL_DESTINATIONS.find((item) => item.id === activeDestination) || ORBITAL_DESTINATIONS[0];

  return (
    <section className="observatory-nav-section" aria-labelledby="observatory-nav-title">
      <div className="observatory-nav-heading">
        <div>
          <div className="section-label">
            <i aria-hidden="true" />
            OBSERVATORY NAVIGATION ARRAY
          </div>
          <h2 id="observatory-nav-title">
            Choose your <em>coordinates.</em>
          </h2>
        </div>
        <p>
          Eight stations across one personal universe.
          <br />
          Select a destination or use <kbd className="inline-kbd">⌘K</kbd> anytime.
        </p>
      </div>

      <div className="orbital-map" role="navigation" aria-label="Orbital portfolio destinations">
        <div className="orbital-ring orbital-ring-outer" aria-hidden="true" />
        <div className="orbital-ring orbital-ring-middle" aria-hidden="true" />
        <div className="orbital-ring orbital-ring-inner" aria-hidden="true" />
        <div className="orbital-crosshair orbital-crosshair-horizontal" aria-hidden="true" />
        <div className="orbital-crosshair orbital-crosshair-vertical" aria-hidden="true" />

        <div className="orbital-hub" aria-hidden="true">
          <span className="orbital-hub-overline">EVENT HORIZON</span>
          <strong>
            EH<span>.</span>
          </strong>
          <span className="orbital-hub-caption">
            {activeObj.number} · {activeObj.title.toUpperCase()}
          </span>
          <i />
        </div>

        {ORBITAL_DESTINATIONS.map((destination) => {
          const pos = orbitalPosition(destination.angleDeg);
          const isActive = activeDestination === destination.id;
          return (
            <a
              key={destination.id}
              href={`#${destination.id}`}
              className={`orbital-destination ${isActive ? "is-active" : ""}`}
              style={{ "--node-x": pos.x, "--node-y": pos.y }}
              onClick={(e) => handleSelect(e, destination.id)}
              aria-current={isActive ? "location" : undefined}
            >
              <span className="orbital-node" aria-hidden="true">
                <span className="orbital-node-core" />
              </span>
              <span className="orbital-destination-copy">
                <small>{destination.number} · STATION</small>
                <strong>{destination.title}</strong>
                <span>{destination.detail}</span>
              </span>
            </a>
          );
        })}

        <span className="orbital-map-coordinate orbital-map-coordinate-a" aria-hidden="true">
          RA 21H 10M
        </span>
        <span className="orbital-map-coordinate orbital-map-coordinate-b" aria-hidden="true">
          DEC +72° 49′
        </span>
      </div>

      <div className="observatory-nav-footer">
        <span>
          <i className="observatory-live-dot" aria-hidden="true" />
          {hasInteracted ? "COORDINATES LOCKED" : "OBSERVATORY ONLINE"}
        </span>
        <span>
          ACTIVE STATION: {activeObj.number} — {activeObj.title.toUpperCase()}
        </span>
        <a
          href="/resume"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/resume", onNavigate);
          }}
        >
          QUICK RESUME ACCESS <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      <nav className="orbital-mobile-list" aria-label="Explore portfolio destinations">
        {ORBITAL_DESTINATIONS.map((destination) => {
          const isActive = activeDestination === destination.id;
          return (
            <a
              key={destination.id}
              href={`#${destination.id}`}
              className={isActive ? "is-active" : ""}
              onClick={(e) => handleSelect(e, destination.id)}
              aria-current={isActive ? "location" : undefined}
            >
              <span className="orbital-mobile-num">{destination.number}</span>
              <span className="orbital-mobile-copy">
                <strong>{destination.title}</strong>
                <small>{destination.detail}</small>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          );
        })}
        <a
          className="orbital-mobile-resume"
          href="/resume"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/resume", onNavigate);
          }}
        >
          <span className="orbital-mobile-num">CV</span>
          <span className="orbital-mobile-copy">
            <strong>Recruiter Resume</strong>
            <small>Preview &amp; PDF download</small>
          </span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </section>
  );
}

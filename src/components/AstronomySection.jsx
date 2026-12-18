import { Telescope } from "lucide-react";

export default function AstronomySection() {
  return (
    <section className="astronomy-section" id="astronomy">
      <div className="astronomy-image" aria-hidden="true" />
      <div className="astronomy-content">
        <div className="section-label">
          <i aria-hidden="true" />
          05 · BEYOND THE SCREEN
        </div>
        <p className="astronomy-kicker">PERSONAL CURIOSITY · SEPARATE FROM WORK CREDENTIALS</p>
        <h2>
          Somewhere between
          <br />
          science and <em>wonder.</em>
        </h2>
        <p>
          Astronomy is my strongest personal hobby—not a formal qualification, just the subject I return to most. Reading about event horizons, relativistic light bending, galaxies, and deep-space observatories keeps me asking bigger questions.
        </p>
        <div className="astronomy-note">
          <Telescope size={18} aria-hidden="true" />
          <span>PERSONAL INTEREST · BLACK HOLES, GALAXIES &amp; SPACE EXPLORATION</span>
        </div>
      </div>
    </section>
  );
}

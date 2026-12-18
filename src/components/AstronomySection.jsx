import { useState } from "react";
import { Telescope } from "lucide-react";

const FIELD_NOTES = [
  {
    id: "doppler",
    number: "01",
    shortLabel: "Doppler Beaming",
    title: "Relativistic Doppler Beaming",
    summary:
      "Notice how the left side of a spinning accretion disk glows brighter than the right: plasma orbiting toward the observer at relativistic speeds experiences Doppler beaming, concentrating its light forward."
  },
  {
    id: "lensing",
    number: "02",
    shortLabel: "Photon Sphere",
    title: "Photon Sphere & Lensed Halo",
    summary:
      "Light from the far side of the accretion disk cannot travel in a straight line past an event horizon—gravity bends rays over and under the shadow, producing the upper and lower arches seen in Gargantua-style simulations."
  },
  {
    id: "eht",
    number: "03",
    shortLabel: "EHT Imaging",
    title: "From Equations to Direct Observation",
    summary:
      "Using Earth-scale Very Long Baseline Interferometry, the Event Horizon Telescope collaboration turned century-old predictions of general relativity into direct radio images of M87* and Sagittarius A*."
  }
];

export default function AstronomySection() {
  const [activeNote, setActiveNote] = useState(FIELD_NOTES[0].id);
  const current = FIELD_NOTES.find((n) => n.id === activeNote) || FIELD_NOTES[0];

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

        <div className="observatory-notes-box" aria-label="Personal astronomy field notes">
          <div className="notes-tabs" role="tablist" aria-label="Select field note">
            {FIELD_NOTES.map((note) => (
              <button
                key={note.id}
                type="button"
                role="tab"
                aria-selected={activeNote === note.id}
                className={`note-tab ${activeNote === note.id ? "is-active" : ""}`}
                onClick={() => setActiveNote(note.id)}
              >
                <span>{note.number}</span> {note.shortLabel}
              </button>
            ))}
          </div>
          <div className="note-panel" aria-live="polite">
            <strong>
              {current.number} · {current.title}
            </strong>
            <p>{current.summary}</p>
          </div>
        </div>

        <div className="astronomy-note">
          <Telescope size={18} aria-hidden="true" />
          <span>PERSONAL INTEREST · BLACK HOLES, GALAXIES &amp; SPACE EXPLORATION</span>
        </div>
      </div>
    </section>
  );
}

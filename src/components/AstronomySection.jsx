import { useState } from "react";
import { Telescope } from "lucide-react";

const FIELD_NOTES = [
  {
    id: "time_travel",
    number: "01",
    shortLabel: "Cosmic Time Travel",
    title: "Looking Up Is Looking Back",
    summary:
      "Because light takes time to travel across space, you never see the universe as it is right now. When you look at the night sky, you are actually seeing the Moon from 1.3 seconds ago, the Sun from 8 minutes ago, and distant stars as they looked thousands of years in the past."
  },
  {
    id: "stardust",
    number: "02",
    shortLabel: "Made of Stardust",
    title: "You Are Literally the Universe",
    summary:
      "Almost every atom in your body—from the calcium in your bones to the iron in your blood—was forged inside the core of a dying star. Billions of years ago, ancient stars exploded and scattered these ingredients across space, eventually forming Earth and you."
  },
  {
    id: "speed",
    number: "03",
    shortLabel: "High-Speed Passenger",
    title: "Sitting Still at 828,000 km/h",
    summary:
      "Even when you are resting on your couch, you are flying through the cosmos at mind-bending speeds. You are spinning with the Earth, orbiting the Sun at 107,000 km/h, and riding along as our entire solar system races around the Milky Way galaxy."
  }
];

export default function AstronomySection() {
  const [activeNote, setActiveNote] = useState(FIELD_NOTES[0].id);
  const current = FIELD_NOTES.find((n) => n.id === activeNote) || FIELD_NOTES[0];

  return (
    <section className="astronomy-section" id="astronomy">
      <div className="astronomy-image" aria-hidden="true" />
      <div className="astronomy-content">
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
          <div className="notes-tabs" role="group" aria-label="Select field note">
            {FIELD_NOTES.map((note) => (
              <button
                key={note.id}
                type="button"
                aria-pressed={activeNote === note.id}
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

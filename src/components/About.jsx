import { ArrowUpRight } from "lucide-react";
import { CURIOSITIES, PROFILE } from "../data/portfolio.js";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-label">
        <i aria-hidden="true" />
        01 · THE OBSERVER
      </div>
      <div className="about-grid">
        <h2 className="section-heading">
          A little curiosity
          <br />
          can open <em>whole worlds.</em>
        </h2>
        <div className="about-copy">
          <p className="lead">
            I&apos;m a BCA student focused on data analytics and software development. What connects the things I build and analyse is a simple habit: when something catches my attention, I want to understand how it works underneath.
          </p>
          <p>
            Across independent projects, I work with Python, Pandas, statistical testing, and data visualization to answer concrete business questions, alongside building responsive web experiences and modular software tools.
          </p>
          <p>
            Outside code and datasets, astronomy is my strongest personal interest—black holes, galaxies, and the physics of spacetime—alongside curiosity about the deep ocean, human behaviour, and the history behind everyday inventions.
          </p>

          <div className="curiosity-list" aria-label="Areas of personal curiosity">
            {CURIOSITIES.map((item) => (
              <span key={item.label} className={item.primary ? "curiosity-primary" : undefined}>
                {item.label}
                {item.note && <small>{item.note}</small>}
              </span>
            ))}
          </div>

          <a className="inline-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            Explore what I build on GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="about-stats">
        <div>
          <strong>02</strong>
          <span>DISCIPLINES · CODE &amp; ANALYTICS</span>
        </div>
        <div>
          <strong>04</strong>
          <span>DOCUMENTED CASE STUDIES</span>
        </div>
        <div>
          <strong>120 hrs</strong>
          <span>BACKEND INTERNSHIP · A+ (50/60)</span>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Award, GraduationCap, Briefcase } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

export default function ExperienceSection({ onNavigate }) {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-label">
        <i aria-hidden="true" />
        07 · EDUCATION &amp; EXPERIENCE
      </div>
      <div className="section-intro">
        <h2 className="section-heading">
          Learning by
          <br />
          <em>building and doing.</em>
        </h2>
        <p>Academic foundation, verified internship work, and ongoing analytical training—stated plainly and accurately.</p>
      </div>

      <div className="timeline">
        {EDUCATION.map((item) => (
          <div className="timeline-item" key={item.degree}>
            <span className="timeline-date">
              <GraduationCap size={14} aria-hidden="true" />
              {item.period}
            </span>
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <span className="timeline-detail">{item.detail}</span>
            </div>
          </div>
        ))}

        {EXPERIENCE.map((item) => (
          <div className="timeline-item" key={item.role}>
            <span className="timeline-date">
              <Briefcase size={14} aria-hidden="true" />
              {item.period}
            </span>
            <div>
              <h3>{item.role}</h3>
              <p>{item.organization}</p>
              <span className="timeline-detail">{item.detail}</span>
              {item.highlights?.length > 0 && (
                <ul className="timeline-highlights">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="certifications-strip" aria-label="Certifications">
        {CERTIFICATIONS.map((cert) => (
          <article className="cert-card" key={cert.title}>
            <Award size={16} aria-hidden="true" />
            <div>
              <strong>{cert.title}</strong>
              <span>
                {cert.issuer} · {cert.status}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="experience-resume-cta">
        <div>
          <strong>Recruiting or reviewing my background?</strong>
          <span>View the structured resume summary and download the authoritative PDF in one click.</span>
        </div>
        <a
          className="button button-primary"
          href="/resume"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/resume", onNavigate);
          }}
        >
          View full resume <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

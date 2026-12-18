import { useState } from "react";
import { ArrowUpRight, Download, FileText, LayoutList } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from "./data/portfolio.js";
import { PROJECTS } from "./data/projects.js";
import { SKILL_SECTORS } from "./data/skills.js";
import { navigateTo } from "./utils/navigation.js";

export default function ResumePage({ onNavigate }) {
  const [viewMode, setViewMode] = useState("pdf");

  return (
    <main id="main-content" className="resume-page" tabIndex={-1}>
      <section className="resume-hero">
        <h1>
          Hiten <em>Ghoghari.</em>
        </h1>
        <p className="resume-summary">{PROFILE.summary}</p>
        <div className="resume-actions">
          <a className="button button-primary" href={PROFILE.resumePdf} download={PROFILE.resumeFilename}>
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
          <a className="button button-secondary" href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
            <FileText size={15} aria-hidden="true" /> Open PDF in new tab <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="resume-workspace" aria-label="Resume document and summary">
        <div className="resume-view-bar">
          <div className="resume-view-tabs" role="tablist" aria-label="Choose resume view">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "pdf"}
              className={`resume-view-tab ${viewMode === "pdf" ? "is-active" : ""}`}
              onClick={() => setViewMode("pdf")}
            >
              <FileText size={14} aria-hidden="true" /> PDF Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "summary"}
              className={`resume-view-tab ${viewMode === "summary" ? "is-active" : ""}`}
              onClick={() => setViewMode("summary")}
            >
              <LayoutList size={14} aria-hidden="true" /> Structured Summary
            </button>
          </div>
          <span className="resume-doc-label">HITEN-GHOGHARI-RESUME.PDF</span>
        </div>

        {viewMode === "pdf" ? (
          <div className="resume-pdf-panel">
            <div className="resume-viewer">
              <iframe title="Hiten Ghoghari resume PDF" src={`${PROFILE.resumePdf}#view=FitH`} />
            </div>
            <p className="resume-fallback">
              If the embedded PDF preview does not load in your browser,{" "}
              <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                open the PDF directly
              </a>{" "}
              or switch to <strong>Structured Summary</strong> above.
            </p>
          </div>
        ) : (
          <div className="resume-summary-panel">
            <div className="resume-quick-facts" aria-label="Key recruiter highlights">
              <article>
                <span>EDUCATION</span>
                <strong>BCA · Expected 2027</strong>
                <small>C.K. Pithawalla College · CGPA 7.11 / 10 through Semester 4</small>
              </article>
              <article>
                <span>EXPERIENCE</span>
                <strong>Backend Development Intern</strong>
                <small>CareerSahi EdTech Pvt. Ltd. · Feb–Mar 2026 · 120 hrs · A+ (50/60)</small>
              </article>
              <article>
                <span>CORE TOOLKIT</span>
                <strong>Python · Statistics · React · SQL</strong>
                <small>Pandas, SciPy, EDA, JavaScript, SQLite3, Git &amp; GitHub</small>
              </article>
            </div>

            <div className="resume-grid">
              <div className="resume-block">
                <h2>Education</h2>
                {EDUCATION.map((edu) => (
                  <article key={edu.degree} className="resume-entry">
                    <div className="resume-entry-top">
                      <strong>{edu.degree}</strong>
                      <span>{edu.period}</span>
                    </div>
                    <p>{edu.institution}</p>
                    <small>{edu.detail}</small>
                  </article>
                ))}

                <h2>Experience</h2>
                {EXPERIENCE.map((exp) => (
                  <article key={exp.role} className="resume-entry">
                    <div className="resume-entry-top">
                      <strong>{exp.role}</strong>
                      <span>{exp.period}</span>
                    </div>
                    <p>{exp.organization}</p>
                    <small>{exp.detail}</small>
                  </article>
                ))}

                <h2>Certifications</h2>
                {CERTIFICATIONS.map((cert) => (
                  <article key={cert.title} className="resume-entry">
                    <div className="resume-entry-top">
                      <strong>{cert.title}</strong>
                      <span>{cert.status}</span>
                    </div>
                    <p>{cert.issuer}</p>
                  </article>
                ))}
              </div>

              <div className="resume-block">
                <h2>Featured Projects</h2>
                {PROJECTS.map((project) => (
                  <article key={project.slug} className="resume-entry">
                    <div className="resume-entry-top">
                      <strong>{project.title}</strong>
                      <a
                        href={`/projects/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/projects/${project.slug}`, onNavigate);
                        }}
                      >
                        Case study <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                    <p>{project.shortDescription}</p>
                    <small>{project.stack.join(" · ")}</small>
                  </article>
                ))}

                <h2>Skills</h2>
                <div className="resume-skills-list">
                  {SKILL_SECTORS.map((sector) => (
                    <div key={sector.id} className="resume-skill-row">
                      <strong>{sector.title}:</strong>{" "}
                      <span>{sector.nodes.map((n) => n.label).join(", ")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Mail, Maximize2, X } from "lucide-react";
import CaseStudyInteractive from "./components/CaseStudyInteractive.jsx";
import { PROJECTS } from "./data/projects.js";
import { PROFILE } from "./data/portfolio.js";
import { navigateTo } from "./utils/navigation.js";

function MetricStrip({ metrics }) {
  return (
    <div className="case-metrics">
      {metrics.map((m) => (
        <div className="case-metric" key={m.label}>
          <strong>{m.value}</strong>
          <span>{m.label}</span>
        </div>
      ))}
    </div>
  );
}

function VisualEvidence({ project, onZoomChart }) {
  if (project.evidenceType === "charts" && project.charts?.length) {
    return (
      <div className="evidence-gallery">
        <div className="evidence-gallery-head">
          <span>VERIFIED VISUAL EVIDENCE ({project.charts.length} CHARTS)</span>
          <span>FROM PUBLIC REPOSITORY</span>
        </div>
        <div className="evidence-charts-grid">
          {project.charts.map((chart) => (
            <figure className="evidence-chart-card" key={chart.src}>
              <button
                type="button"
                className="evidence-chart-trigger"
                onClick={() => onZoomChart(chart)}
                aria-label={`Inspect ${chart.title} chart in larger view`}
              >
                <img src={chart.src} alt={`${chart.title} — ${chart.caption}`} loading="lazy" decoding="async" />
                <span className="chart-zoom-badge" aria-hidden="true">
                  <Maximize2 size={13} /> Inspect
                </span>
              </button>
              <figcaption>
                <strong>{chart.title}</strong>
                <span>{chart.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }

  if (project.evidenceType === "architecture" && project.architectureNodes?.length) {
    return (
      <div className="evidence-panel evidence-architecture">
        <div className="evidence-heading">
          <span>{project.architectureTitle}</span>
          <span>VERIFIED SYSTEM STRUCTURE</span>
        </div>
        <div className="arch-pipeline">
          {project.architectureNodes.map((node) => (
            <article className="arch-node" key={node.stage}>
              <span className="arch-stage">{node.stage}</span>
              <strong>{node.title}</strong>
              <p>{node.detail}</p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export default function CaseStudy({ slug, onNavigate }) {
  const [zoomedChart, setZoomedChart] = useState(null);
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    if (!zoomedChart) return;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomedChart(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedChart]);

  if (!project) {
    return (
      <main id="main-content" className="case-not-found" tabIndex={-1}>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo("/", onNavigate);
          }}
        >
          ← Back to portfolio
        </a>
        <h1>That project isn&apos;t in this archive.</h1>
      </main>
    );
  }

  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];

  return (
    <main id="main-content" className="case-page" tabIndex={-1}>
      <section className="case-hero">
        <div className="case-hero-glow" aria-hidden="true" />
        <div className="case-hero-inner">
          <a
            className="case-back-crumb"
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/#projects", onNavigate);
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" /> All projects
          </a>

          <div className="case-eyebrow">
            MISSION {project.number} <i aria-hidden="true" /> {project.type}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {project.title}
          </motion.h1>

          <p>{project.subtitle}</p>

          <div className="case-tags">
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          <div className="case-hero-actions">
            <a className="button button-primary" href={project.repo} target="_blank" rel="noopener noreferrer">
              View source code <Github size={15} aria-hidden="true" />
            </a>
            {project.liveUrl && (
              <a className="button button-secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit live site <ExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            <a
              className="case-text-link"
              href="/resume"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/resume", onNavigate);
              }}
            >
              View resume <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="case-hero-index" aria-hidden="true">
          CASE FILE / {project.number}
        </div>
      </section>

      <section className="case-body">
        <div className="case-main-column">
          <div className="case-section">
            <span className="case-section-label">01 / OVERVIEW</span>
            <h2>
              The question
              <br />
              <em>behind the work.</em>
            </h2>
            <p className="case-lead">{project.overview}</p>
          </div>

          <div className="case-section">
            <span className="case-section-label">02 / PROBLEM STATEMENT &amp; OBJECTIVE</span>
            <h2>
              What needed
              <br />
              <em>to be understood.</em>
            </h2>
            <p>{project.problemStatement}</p>
            <div className="case-objective-box">
              <span>OBJECTIVE</span>
              <p>{project.objective}</p>
            </div>
          </div>

          <div className="case-section">
            <span className="case-section-label">03 / METHODOLOGY &amp; IMPLEMENTATION</span>
            <h2>
              How it was
              <br />
              <em>investigated and built.</em>
            </h2>
            <ol className="case-steps">
              {project.methodology.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  <div>{step}</div>
                </li>
              ))}
            </ol>
            <p className="case-implementation-note">{project.implementation}</p>
          </div>

          <div className="case-section">
            <span className="case-section-label">04 / RESULTS &amp; VISUAL EVIDENCE</span>
            <h2>
              What the work
              <br />
              <em>revealed.</em>
            </h2>
            <ul className="case-findings">
              {project.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <CaseStudyInteractive project={project} />
            <VisualEvidence project={project} onZoomChart={setZoomedChart} />
          </div>

          <div className="case-section">
            <span className="case-section-label">05 / KEY LEARNINGS &amp; LIMITATIONS</span>
            <h2>
              What I took
              <br />
              <em>away.</em>
            </h2>
            <ul className="case-findings">
              {project.learnings.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="case-aside" aria-label="Case study summary">
          <span className="case-section-label">AT A GLANCE</span>
          <MetricStrip metrics={project.metrics} />
          <div className="case-aside-card">
            <span>SOURCE REPOSITORY</span>
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              Open on GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          {project.liveUrl && (
            <div className="case-aside-card">
              <span>LIVE DEPLOYMENT</span>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit live site <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          )}
          <div className="case-aside-card">
            <span>DISCUSS THIS PROJECT</span>
            <a href={`mailto:${PROFILE.email}`}>
              Email {PROFILE.name.split(" ")[0]} <Mail size={14} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </section>

      <section className="case-next" aria-label="Navigate case studies">
        <span>CONTINUE EXPLORING</span>
        <div className="case-next-grid">
          {prevProject ? (
            <a
              className="case-pager-card"
              href={`/projects/${prevProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/projects/${prevProject.slug}`, onNavigate);
              }}
            >
              <small>
                <ArrowLeft size={13} aria-hidden="true" /> PREVIOUS MISSION ({prevProject.number})
              </small>
              <strong>{prevProject.title}</strong>
            </a>
          ) : (
            <a
              className="case-pager-card"
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/#projects", onNavigate);
              }}
            >
              <small>
                <ArrowLeft size={13} aria-hidden="true" /> RETURN TO ARCHIVE
              </small>
              <strong>All Selected Projects</strong>
            </a>
          )}

          {nextProject && (
            <a
              className="case-pager-card is-next"
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/projects/${nextProject.slug}`, onNavigate);
              }}
            >
              <small>
                NEXT MISSION ({nextProject.number}) <ArrowRight size={13} aria-hidden="true" />
              </small>
              <strong>{nextProject.title}</strong>
            </a>
          )}
        </div>
      </section>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomedChart && (
              <motion.div
                className="lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(e) => {
                  if (e.target === e.currentTarget) setZoomedChart(null);
                }}
              >
                <motion.div
                  className="lightbox-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="chart-lightbox-title"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                >
                  <div className="lightbox-header">
                    <div>
                      <span id="chart-lightbox-title">{zoomedChart.title}</span>
                      <small>{zoomedChart.caption}</small>
                    </div>
                    <button type="button" onClick={() => setZoomedChart(null)} aria-label="Close chart preview">
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="lightbox-body">
                    <img src={zoomedChart.src} alt={`${zoomedChart.title} — ${zoomedChart.caption}`} />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}

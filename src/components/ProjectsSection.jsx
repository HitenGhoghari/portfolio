import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "../data/projects.js";
import { PROFILE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

export default function ProjectsSection({ onNavigate }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-intro project-intro">
        <h2 className="section-heading">
          Selected work.
          <br />
          <em>Real questions. Real builds.</em>
        </h2>
        <p>Case studies across exploratory analytics, statistical experimentation, web craft, and modular Python AI.</p>
      </div>

      <div className="project-list">
        {PROJECTS.map((project, index) => (
          <motion.article
            className={`project-row accent-${project.accent}`}
            key={project.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <div className="project-type-row">
                <span className="project-type">{project.type}</span>
              </div>
              <h3>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/projects/${project.slug}`, onNavigate);
                  }}
                >
                  {project.title}
                </a>
              </h3>
              <p>{project.shortDescription}</p>
              <div className="tag-list">
                {project.stack.slice(0, 5).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links-row">
                <a
                  className="case-study-link"
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/projects/${project.slug}`, onNavigate);
                  }}
                >
                  Read full case study <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    className="case-live-inline"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live site <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            <div className="project-metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </div>
            <a
              className="project-link"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} repository on GitHub`}
              title="Open GitHub repository"
            >
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </motion.article>
        ))}
      </div>

      <div className="archive-footer">
        <span>ALL CASE STUDIES BACKED BY PUBLIC REPOSITORIES</span>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
          Explore GitHub profile <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

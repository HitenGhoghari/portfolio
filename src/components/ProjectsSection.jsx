import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, BarChart3, Code2, Layers } from "lucide-react";
import { PROJECTS } from "../data/projects.js";
import { PROFILE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

const LENS_OPTIONS = [
  { id: "all", label: "All Work (4)", icon: Layers, note: "Full portfolio across analytics & software builds." },
  { id: "analyst", label: "Data Analyst Lens", icon: BarChart3, note: "Prioritizes exploratory data analysis, hypothesis testing & statistical impact." },
  { id: "developer", label: "Developer Lens", icon: Code2, note: "Prioritizes React frontend architecture, Python systems & modular engineering." }
];

export default function ProjectsSection({ onNavigate, roleLens = "all", onChangeRoleLens }) {
  const orderedProjects = useMemo(() => {
    if (roleLens === "all") return PROJECTS;
    return [...PROJECTS].sort((a, b) => {
      const aMatch = a.roleFocus === roleLens ? 0 : 1;
      const bMatch = b.roleFocus === roleLens ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [roleLens]);

  const activeLens = LENS_OPTIONS.find((l) => l.id === roleLens) || LENS_OPTIONS[0];

  return (
    <section className="section projects-section" id="projects">
      <div className="section-label">
        <i aria-hidden="true" />
        03 · MISSION ARCHIVE
      </div>
      <div className="section-intro project-intro">
        <h2 className="section-heading">
          Selected work.
          <br />
          <em>Real questions. Real builds.</em>
        </h2>
        <p>{activeLens.note}</p>
      </div>

      {onChangeRoleLens && (
        <div className="role-lens-bar" role="group" aria-label="Filter or prioritize projects by role focus">
          <span className="role-lens-label">RECRUITER LENS</span>
          <div className="role-lens-options">
            {LENS_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isActive = roleLens === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`role-lens-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => onChangeRoleLens(option.id)}
                >
                  <Icon size={14} aria-hidden="true" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="project-list">
        {orderedProjects.map((project, index) => {
          const isMatch = roleLens !== "all" && project.roleFocus === roleLens;
          const isSecondary = roleLens !== "all" && project.roleFocus !== roleLens;
          return (
            <motion.article
              layout
              className={`project-row accent-${project.accent} ${isMatch ? "is-role-match" : ""} ${
                isSecondary ? "is-role-secondary" : ""
              }`}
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
                  {isMatch && <span className="role-match-pill">PRIMARY MATCH</span>}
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
          );
        })}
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

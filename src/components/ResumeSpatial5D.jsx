import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Award, BarChart3, Briefcase, Code2, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "../data/portfolio.js";
import { PROJECTS } from "../data/projects.js";
import { SKILL_SECTORS } from "../data/skills.js";
import { navigateTo } from "../utils/navigation.js";

const VISUAL_NODES = [
  {
    id: "education",
    category: "ACADEMIC",
    title: "Education",
    subtitle: "BCA · Expected 2027",
    metric: "7.11 / 10",
    metricLabel: "CGPA through Sem 4",
    icon: GraduationCap,
    coords: { x: 22, y: 24, z: 22 },
    details: {
      heading: EDUCATION[0].degree,
      sub: EDUCATION[0].institution,
      pills: ["Expected Graduation: 2027", "CGPA 7.11 / 10 (Sem 4)", "Surat, Gujarat"],
      highlights: [
        "Core computer applications foundation across programming, relational databases, and statistical reasoning."
      ]
    }
  },
  {
    id: "experience",
    category: "INTERNSHIP",
    title: "Experience",
    subtitle: "CareerSahi EdTech",
    metric: "120 hrs",
    metricLabel: "A+ assessment (50/60)",
    icon: Briefcase,
    coords: { x: 76, y: 23, z: 34 },
    details: {
      heading: EXPERIENCE[0].role,
      sub: EXPERIENCE[0].organization,
      pills: ["Feb – Mar 2026", "120 Internship Hours", "A+ Assessment (50/60)"],
      highlights: EXPERIENCE[0].highlights
    }
  },
  {
    id: "analytics",
    category: "DATA ANALYTICS",
    title: "Data & Stats",
    subtitle: "Churn & A/B Tests",
    metric: "97,232",
    metricLabel: "Records analysed",
    icon: BarChart3,
    coords: { x: 24, y: 70, z: 28 },
    details: {
      heading: "Data Analytics & Experimentation",
      sub: "Python · Pandas · NumPy · Matplotlib · Seaborn · SciPy",
      pills: ["7,043 Telco Records (26.5% Churn)", "90,189 Players (−0.82 pp 7-Day)", "Chi-Square & Welch's t-test"],
      projects: PROJECTS.filter((p) => p.roleFocus === "analyst"),
      highlights: [
        "Investigating business questions through EDA, statistical hypothesis testing, and decision-ready visuals."
      ]
    }
  },
  {
    id: "engineering",
    category: "DEVELOPMENT",
    title: "Software & AI",
    subtitle: "React + Python Builds",
    metric: "88",
    metricLabel: "T.R.A.V.I.S. skills",
    icon: Code2,
    coords: { x: 76, y: 71, z: 24 },
    details: {
      heading: "Web & Python Engineering",
      sub: "React · Vite · JavaScript · Python · Groq · faster-whisper",
      pills: ["Lavanya Memories (Live Web)", "T.R.A.V.I.S. v2.0 (88 Commands)", "3-Layer Persistent Memory"],
      projects: PROJECTS.filter((p) => p.roleFocus === "developer"),
      highlights: [
        "Building responsive interfaces and modular voice-interactive Python applications."
      ]
    }
  },
  {
    id: "toolkit",
    category: "OVERVIEW",
    title: "Toolkit & Certs",
    subtitle: "32 Verified Skills",
    metric: "4 Domains",
    metricLabel: "Analytics, Stats, Dev, Tools",
    icon: Award,
    coords: { x: 50, y: 47, z: 44 },
    details: {
      heading: "Technical Toolkit & Certifications",
      sub: "Verified skills across coursework, internship & projects",
      pills: CERTIFICATIONS.map((c) => `${c.title} (${c.status})`),
      sectors: SKILL_SECTORS,
      highlights: []
    }
  }
];

export default function ResumeSpatial5D({ onNavigate }) {
  const systemReduceMotion = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState("toolkit");
  const [canHover, setCanHover] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });

  const rotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const rotateX = useTransform(smoothY, [-1, 1], [6, -6]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e) => setCanHover(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handlePointerMove = (event) => {
    if (systemReduceMotion || !canHover) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const activeNode = useMemo(
    () => VISUAL_NODES.find((n) => n.id === activeNodeId) || VISUAL_NODES[0],
    [activeNodeId]
  );

  return (
    <div className="spatial-5d-shell">
      <div className="spatial-workspace">
        <div
          className="spatial-stage-viewport"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="Visual interactive resume map"
        >
          <motion.div
            className="spatial-stage-plane"
            style={systemReduceMotion || !canHover ? undefined : { rotateX, rotateY }}
          >
            <div className="spatial-grid-floor" aria-hidden="true" />
            <div className="spatial-orbit-ring ring-outer" aria-hidden="true" />
            <div className="spatial-orbit-ring ring-inner" aria-hidden="true" />

            <svg className="spatial-tethers" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {VISUAL_NODES.filter((n) => n.id !== "toolkit").map((node) => {
                const isSelected = activeNodeId === node.id || activeNodeId === "toolkit";
                return (
                  <line
                    key={node.id}
                    x1={node.coords.x}
                    y1={node.coords.y}
                    x2={50}
                    y2={47}
                    className={`spatial-tether ${isSelected ? "is-lit" : ""}`}
                  />
                );
              })}
            </svg>

            {VISUAL_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = activeNodeId === node.id;
              const zOffset = isSelected ? node.coords.z + 28 : node.coords.z;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={`spatial-node ${isSelected ? "is-selected" : ""}`}
                  style={{
                    left: `${node.coords.x}%`,
                    top: `${node.coords.y}%`,
                    transform: systemReduceMotion
                      ? "translate(-50%, -50%)"
                      : `translate(-50%, -50%) translateZ(${zOffset}px)`
                  }}
                >
                  <span className="spatial-node-head">
                    <Icon size={15} aria-hidden="true" />
                    <strong>{node.title}</strong>
                  </span>
                  <span className="spatial-node-metric">{node.metric}</span>
                  <small>{node.subtitle}</small>
                </button>
              );
            })}
          </motion.div>

          <div className="spatial-stage-hud" aria-hidden="true">
            <span>VISUAL RESUME MAP</span>
            <span>SELECT ANY CARD TO INSPECT</span>
          </div>
        </div>

        <div className="spatial-inspector-wrap" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.aside
              key={activeNode.id}
              className="spatial-inspector"
              initial={systemReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={systemReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
            <div className="spatial-inspector-meta">
              <span>{activeNode.category}</span>
            </div>

            <h3>{activeNode.details.heading}</h3>
            <p className="spatial-inspector-sub">{activeNode.details.sub}</p>

            <div className="spatial-metric-banner">
              <strong>{activeNode.metric}</strong>
              <span>{activeNode.metricLabel}</span>
            </div>

            {activeNode.details.pills?.length > 0 && (
              <div className="visual-stat-pills">
                {activeNode.details.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            )}

            {activeNode.details.highlights?.length > 0 && (
              <ul className="spatial-highlights">
                {activeNode.details.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            {activeNode.details.projects && (
              <div className="spatial-project-links">
                {activeNode.details.projects.map((p) => (
                  <a
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/projects/${p.slug}`, onNavigate);
                    }}
                  >
                    <span>
                      <strong>{p.title}</strong>
                      <small>
                        {p.metric} · {p.metricLabel}
                      </small>
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {activeNode.details.sectors && (
              <div className="spatial-toolkit-grid">
                {activeNode.details.sectors.map((s) => (
                  <div key={s.id} className="spatial-toolkit-group">
                    <strong>{s.title}</strong>
                    <div className="visual-skill-chips">
                      {s.nodes.map((n) => (
                        <span key={n.id}>{n.label}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.aside>
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

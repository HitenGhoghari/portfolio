import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Award, BarChart3, Briefcase, Clock, Code2, Compass, GraduationCap, Layers } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "../data/portfolio.js";
import { PROJECTS } from "../data/projects.js";
import { SKILL_SECTORS } from "../data/skills.js";
import { navigateTo } from "../utils/navigation.js";

const SPATIAL_NODES = [
  {
    id: "education",
    code: "NODE 01 · X−18 Y+14 Z+20",
    title: "Education",
    subtitle: "BCA · Expected 2027",
    metric: "7.11 / 10",
    metricLabel: "CGPA through Sem 4",
    domain: "credentials",
    epoch: "t1",
    icon: GraduationCap,
    coords: { x: 22, y: 25, z: 22 },
    details: {
      heading: EDUCATION[0].degree,
      sub: `${EDUCATION[0].institution} · ${EDUCATION[0].period}`,
      highlights: [
        EDUCATION[0].detail,
        "Core coursework spanning C, C++, Java, SQL/SQLite, Web Development, and Statistical Methods."
      ]
    }
  },
  {
    id: "experience",
    code: "NODE 02 · X+22 Y+12 Z+34",
    title: "Internship",
    subtitle: "CareerSahi EdTech",
    metric: "120 hrs",
    metricLabel: "A+ assessment (50/60)",
    domain: "credentials",
    epoch: "t2",
    icon: Briefcase,
    coords: { x: 76, y: 23, z: 34 },
    details: {
      heading: `${EXPERIENCE[0].role} — ${EXPERIENCE[0].organization}`,
      sub: `${EXPERIENCE[0].period} · ${EXPERIENCE[0].detail}`,
      highlights: EXPERIENCE[0].highlights
    }
  },
  {
    id: "analytics",
    code: "NODE 03 · X−20 Y−12 Z+28",
    title: "Data Analytics",
    subtitle: "Churn & A/B Experiments",
    metric: "97,232",
    metricLabel: "Total records analysed",
    domain: "analytics",
    epoch: "t3",
    icon: BarChart3,
    coords: { x: 24, y: 69, z: 28 },
    details: {
      heading: "Statistical & Exploratory Analytics",
      sub: "Python · Pandas · NumPy · Matplotlib · Seaborn · SciPy",
      projects: PROJECTS.filter((p) => p.roleFocus === "analyst"),
      highlights: [
        "Telco Churn: 7,043 records, 26.5% churn, Chi-square & Welch's t-tests, 5 retention recommendations.",
        "Cookie Cats A/B Test: 90,189 players, −0.82 pp 7-day retention delta (p = 0.0016), supported gate_30."
      ]
    }
  },
  {
    id: "engineering",
    code: "NODE 04 · X+22 Y−14 Z+24",
    title: "Software & AI",
    subtitle: "React + Python Systems",
    metric: "88",
    metricLabel: "T.R.A.V.I.S. skills · 11 modules",
    domain: "engineering",
    epoch: "t3",
    icon: Code2,
    coords: { x: 75, y: 71, z: 24 },
    details: {
      heading: "Web & Modular Python Engineering",
      sub: "React · Vite · JavaScript · Python · Groq · faster-whisper",
      projects: PROJECTS.filter((p) => p.roleFocus === "developer"),
      highlights: [
        "Lavanya Memories: React + Vite photography portfolio with Cloudinary delivery and scroll restoration.",
        "T.R.A.V.I.S. v2.0: Offline Whisper STT, Kokoro/Piper dual-voice TTS, 3-layer memory, 120s shutdown safety."
      ]
    }
  },
  {
    id: "toolkit",
    code: "NODE 05 · X0 Y0 Z+44",
    title: "Toolkit & Certs",
    subtitle: "32 Verified Skills",
    metric: "4 Sectors",
    metricLabel: "Analytics, Stats, Dev, Tools",
    domain: "all",
    epoch: "t4",
    icon: Award,
    coords: { x: 50, y: 48, z: 44 },
    details: {
      heading: "Full Technical Toolkit & Certifications",
      sub: "Ready for Data Analytics & Software Development roles (Expected 2027)",
      sectors: SKILL_SECTORS,
      certifications: CERTIFICATIONS,
      highlights: [
        "Backend Development Internship Certificate (A+, 50/60) & Data Analytics – Udemy (In Progress).",
        "Statistics: Descriptive, Probability, Hypothesis Testing, Z-test, T-test, Chi-square, ANOVA, Correlation, CI, CLT."
      ]
    }
  }
];

const EPOCHS_4D = [
  { id: "all", label: "All Time", range: "2024 — 2027", note: "Complete trajectory across coursework, internship, builds, and target graduation." },
  { id: "t1", label: "T1 · Foundation", range: "Coursework", note: "BCA core computer science, SQL/SQLite, C/C++/Java, and statistical inference." },
  { id: "t2", label: "T2 · Internship", range: "Feb — Mar 2026", note: "120-hour Backend Development Internship at CareerSahi EdTech Pvt. Ltd. (A+ 50/60)." },
  { id: "t3", label: "T3 · Builds", range: "2026 Projects", note: "Public analytics notebooks, React photography platform, and T.R.A.V.I.S. v2.0 voice assistant." },
  { id: "t4", label: "T4 · Horizon", range: "Expected 2027", note: "Graduating BCA in 2027; open to practical software engineering and data analytics work." }
];

const DOMAINS_5D = [
  { id: "all", label: "All 5D", icon: Layers },
  { id: "analytics", label: "Data & Stats", icon: BarChart3 },
  { id: "engineering", label: "Software & AI", icon: Code2 },
  { id: "credentials", label: "Credentials", icon: Compass }
];

export default function ResumeSpatial5D({ onNavigate }) {
  const systemReduceMotion = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState("toolkit");
  const [activeEpoch, setActiveEpoch] = useState("all");
  const [activeDomain, setActiveDomain] = useState("all");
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

  const handleEpochSelect = (epochId) => {
    setActiveEpoch(epochId);
    if (epochId !== "all") {
      const matching = SPATIAL_NODES.find((n) => n.epoch === epochId);
      if (matching) setActiveNodeId(matching.id);
    }
  };

  const handleDomainSelect = (domainId) => {
    setActiveDomain(domainId);
    if (domainId !== "all") {
      const matching = SPATIAL_NODES.find((n) => n.domain === domainId || n.domain === "all");
      if (matching) setActiveNodeId(matching.id);
    }
  };

  const activeNode = useMemo(
    () => SPATIAL_NODES.find((n) => n.id === activeNodeId) || SPATIAL_NODES[0],
    [activeNodeId]
  );

  const currentEpochMeta = EPOCHS_4D.find((e) => e.id === activeEpoch) || EPOCHS_4D[0];
  const epochIndex = Math.max(0, EPOCHS_4D.findIndex((e) => e.id === activeEpoch));

  return (
    <div className="spatial-5d-shell">
      {/* 5D Domain Vector Bar & 4D Time Axis */}
      <div className="spatial-controls-grid">
        <div className="spatial-control-block">
          <span className="spatial-control-label">5D · DOMAIN FOCUS</span>
          <div className="spatial-pill-row" role="group" aria-label="Filter 5th dimension domain">
            {DOMAINS_5D.map((d) => {
              const Icon = d.icon;
              const isActive = activeDomain === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`spatial-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleDomainSelect(d.id)}
                >
                  <Icon size={14} aria-hidden="true" />
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="spatial-control-block">
          <div className="spatial-time-head">
            <span className="spatial-control-label">
              <Clock size={12} aria-hidden="true" /> 4D · TIME TRAJECTORY
            </span>
            <small>{currentEpochMeta.range}</small>
          </div>
          <div className="spatial-time-controls">
            <label htmlFor="resume-4d-slider" className="visually-hidden">
              Scrub 4D career timeline
            </label>
            <input
              id="resume-4d-slider"
              name="timelineEpoch"
              type="range"
              min={0}
              max={EPOCHS_4D.length - 1}
              step={1}
              value={epochIndex}
              onChange={(e) => handleEpochSelect(EPOCHS_4D[Number(e.target.value)].id)}
            />
            <div className="spatial-epoch-chips" role="group" aria-label="Select timeline epoch">
              {EPOCHS_4D.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  aria-pressed={activeEpoch === ep.id}
                  className={`spatial-epoch-chip ${activeEpoch === ep.id ? "is-active" : ""}`}
                  onClick={() => handleEpochSelect(ep.id)}
                >
                  {ep.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3D Interactive Spatial Stage + Live Dimensional Inspector */}
      <div className="spatial-workspace">
        <div
          className="spatial-stage-viewport"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="3D interactive resume space"
        >
          <motion.div
            className="spatial-stage-plane"
            style={systemReduceMotion || !canHover ? undefined : { rotateX, rotateY }}
          >
            <div className="spatial-grid-floor" aria-hidden="true" />
            <div className="spatial-orbit-ring ring-outer" aria-hidden="true" />
            <div className="spatial-orbit-ring ring-inner" aria-hidden="true" />

            <svg className="spatial-tethers" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {SPATIAL_NODES.filter((n) => n.id !== "toolkit").map((node) => {
                const isSelected = activeNodeId === node.id || activeNodeId === "toolkit";
                return (
                  <line
                    key={node.id}
                    x1={node.coords.x}
                    y1={node.coords.y}
                    x2={50}
                    y2={48}
                    className={`spatial-tether ${isSelected ? "is-lit" : ""}`}
                  />
                );
              })}
            </svg>

            {SPATIAL_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = activeNodeId === node.id;
              const epochMatches = activeEpoch === "all" || node.epoch === activeEpoch;
              const domainMatches = activeDomain === "all" || node.domain === activeDomain || node.domain === "all";
              const isHighlighted = epochMatches && domainMatches;

              const zOffset = isSelected ? node.coords.z + 28 : isHighlighted ? node.coords.z : -14;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={`spatial-node ${isSelected ? "is-selected" : ""} ${!isHighlighted ? "is-recessed" : ""}`}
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
            <span>3D · PERSPECTIVE FIELD</span>
            <span>{activeNode.code}</span>
          </div>
        </div>

        {/* Synchronized Inspector Drawer */}
        <AnimatePresence mode="wait">
          <motion.aside
            key={activeNode.id}
            className="spatial-inspector"
            aria-live="polite"
            initial={systemReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={systemReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div className="spatial-inspector-meta">
              <span>{activeNode.code}</span>
              <span className="spatial-epoch-tag">{currentEpochMeta.range}</span>
            </div>

            <h3>{activeNode.details.heading}</h3>
            <p className="spatial-inspector-sub">{activeNode.details.sub}</p>

            <div className="spatial-metric-banner">
              <strong>{activeNode.metric}</strong>
              <span>{activeNode.metricLabel}</span>
            </div>

            <ul className="spatial-highlights">
              {activeNode.details.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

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
                      <small>{p.metric} · {p.metricLabel}</small>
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
                    <span>{s.nodes.map((n) => n.label).join(", ")}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="spatial-epoch-note">{currentEpochMeta.note}</p>
          </motion.aside>
        </AnimatePresence>
      </div>
    </div>
  );
}

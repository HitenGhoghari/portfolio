import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { BarChart3, Code2, Database, Compass, Sparkles } from "lucide-react";
import { SKILL_SECTORS } from "../data/skills.js";

const sectorIcons = {
  analytics: BarChart3,
  statistics: Compass,
  programming: Code2,
  tools: Database
};

const LENS_SECTOR_MAP = {
  all: null,
  analyst: ["analytics", "statistics"],
  developer: ["programming", "tools"]
};

export default function SkillsConstellation({ roleLens = "all", onChangeRoleLens }) {
  const [activeSectorId, setActiveSectorId] = useState("all");
  const [selectedNodeId, setSelectedNodeId] = useState("pandas");

  useEffect(() => {
    if (roleLens === "analyst") {
      setActiveSectorId("analytics");
      setSelectedNodeId("pandas");
    } else if (roleLens === "developer") {
      setActiveSectorId("programming");
      setSelectedNodeId("react");
    } else {
      setActiveSectorId("all");
    }
  }, [roleLens]);

  const visibleSectors = useMemo(() => {
    if (activeSectorId !== "all") {
      return SKILL_SECTORS.filter((s) => s.id === activeSectorId);
    }
    const lensSectors = LENS_SECTOR_MAP[roleLens];
    if (lensSectors) {
      return [...SKILL_SECTORS].sort((a, b) => {
        const aIn = lensSectors.includes(a.id) ? 0 : 1;
        const bIn = lensSectors.includes(b.id) ? 0 : 1;
        return aIn - bIn;
      });
    }
    return SKILL_SECTORS;
  }, [activeSectorId, roleLens]);

  const allNodes = useMemo(
    () =>
      SKILL_SECTORS.flatMap((sector) =>
        sector.nodes.map((node) => ({
          ...node,
          sectorId: sector.id,
          sectorTitle: sector.title,
          sectorRegion: sector.region,
          accent: sector.accent
        }))
      ),
    []
  );

  const selectedSkill = allNodes.find((n) => n.id === selectedNodeId) || allNodes[0];

  const handleSectorChange = (sectorId) => {
    setActiveSectorId(sectorId);
    if (sectorId !== "all") {
      const targetSector = SKILL_SECTORS.find((s) => s.id === sectorId);
      if (targetSector?.nodes[0]) {
        setSelectedNodeId(targetSector.nodes[0].id);
      }
    }
  };

  return (
    <section className="section skills-section" id="skills">
      <div className="section-label">
        <i aria-hidden="true" />
        02 · SKILLS CONSTELLATION
      </div>

      <div className="section-intro">
        <h2 className="section-heading">
          Tools mapped by
          <br />
          <em>purpose and practice.</em>
        </h2>
        <p>
          No invented percentages or inflated ratings—just the languages, statistical methods, and tools I apply across coursework, internship work, and independent projects.
        </p>
      </div>

      {onChangeRoleLens && (
        <div className="role-lens-bar" role="group" aria-label="Switch portfolio role perspective">
          <span className="role-lens-label">ROLE FOCUS</span>
          <div className="role-lens-options">
            <button
              type="button"
              aria-pressed={roleLens === "all"}
              className={`role-lens-btn ${roleLens === "all" ? "is-active" : ""}`}
              onClick={() => onChangeRoleLens("all")}
            >
              Full Universe
            </button>
            <button
              type="button"
              aria-pressed={roleLens === "analyst"}
              className={`role-lens-btn ${roleLens === "analyst" ? "is-active" : ""}`}
              onClick={() => onChangeRoleLens("analyst")}
            >
              Data Analyst
            </button>
            <button
              type="button"
              aria-pressed={roleLens === "developer"}
              className={`role-lens-btn ${roleLens === "developer" ? "is-active" : ""}`}
              onClick={() => onChangeRoleLens("developer")}
            >
              Developer
            </button>
          </div>
        </div>
      )}

      <div className="constellation-controls" role="tablist" aria-label="Filter skill constellation sectors">
        <button
          type="button"
          role="tab"
          aria-selected={activeSectorId === "all"}
          className={`constellation-tab ${activeSectorId === "all" ? "is-active" : ""}`}
          onClick={() => handleSectorChange("all")}
        >
          <Sparkles size={14} aria-hidden="true" />
          All Sectors ({allNodes.length})
        </button>
        {SKILL_SECTORS.map((sector) => {
          const Icon = sectorIcons[sector.id];
          const isActive = activeSectorId === sector.id;
          return (
            <button
              key={sector.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`constellation-tab accent-${sector.accent} ${isActive ? "is-active" : ""}`}
              onClick={() => handleSectorChange(sector.id)}
            >
              <Icon size={14} aria-hidden="true" />
              {sector.title}
            </button>
          );
        })}
      </div>

      <div className="constellation-workspace">
        <div className="constellation-sky" aria-label="Interactive skills constellation map">
          <svg className="constellation-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <line x1="50" y1="6" x2="50" y2="96" className="sky-axis" />
            <line x1="6" y1="65" x2="94" y2="65" className="sky-axis" />
            <circle cx="50" cy="54" r="36" className="sky-orbit" />

            {SKILL_SECTORS.map((sector) => {
              const dimmed = activeSectorId !== "all" && activeSectorId !== sector.id;
              return sector.edges.map(([fromId, toId]) => {
                const a = sector.nodes.find((n) => n.id === fromId);
                const b = sector.nodes.find((n) => n.id === toId);
                if (!a || !b) return null;
                const isConnectedToSelected = selectedNodeId === a.id || selectedNodeId === b.id;
                return (
                  <line
                    key={`${fromId}-${toId}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className={`constellation-edge accent-${sector.accent} ${dimmed ? "is-dimmed" : ""} ${
                      isConnectedToSelected ? "is-highlighted" : ""
                    }`}
                  />
                );
              });
            })}
          </svg>

          <span className="sky-quadrant-label q-tl" aria-hidden="true">
            DATA &amp; ANALYTICS
          </span>
          <span className="sky-quadrant-label q-tr" aria-hidden="true">
            STATISTICS &amp; TESTING
          </span>
          <span className="sky-quadrant-label q-bl" aria-hidden="true">
            PROGRAMMING &amp; WEB
          </span>
          <span className="sky-quadrant-label q-br" aria-hidden="true">
            DATABASES &amp; TOOLS
          </span>

          {allNodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isDimmed = activeSectorId !== "all" && activeSectorId !== node.sectorId;
            return (
              <button
                key={node.id}
                type="button"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={`star-node accent-${node.accent} ${isSelected ? "is-selected" : ""} ${
                  isDimmed ? "is-dimmed" : ""
                }`}
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={isSelected}
              >
                <span className="star-node-dot" aria-hidden="true" />
                <span className="star-node-label">{node.label}</span>
              </button>
            );
          })}
        </div>

        <motion.aside
          key={selectedSkill.id}
          className={`constellation-inspector accent-${selectedSkill.accent}`}
          aria-live="polite"
          initial={{ opacity: 0.5, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="inspector-header">
            <span>{selectedSkill.sectorRegion}</span>
            <small>{selectedSkill.sectorTitle}</small>
          </div>
          <h3>{selectedSkill.label}</h3>
          <p className="inspector-role">{selectedSkill.role}</p>
          <div className="inspector-meta">
            <span>APPLIED IN</span>
            <strong>{selectedSkill.usedIn}</strong>
          </div>

          <div className="inspector-sector-summary">
            <span>SECTOR FOCUS</span>
            <p>{SKILL_SECTORS.find((s) => s.id === selectedSkill.sectorId)?.summary}</p>
          </div>
        </motion.aside>
      </div>

      <div className="skill-matrix-grid">
        {visibleSectors.map((sector) => {
          const Icon = sectorIcons[sector.id];
          return (
            <article key={sector.id} className={`skill-matrix-card accent-${sector.accent}`}>
              <div className="skill-card-top">
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>{sector.number}</span>
              </div>
              <h3>{sector.title}</h3>
              <p className="skill-matrix-summary">{sector.summary}</p>
              <div className="skill-chip-list">
                {sector.nodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className={`skill-chip ${selectedNodeId === node.id ? "is-selected" : ""}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={selectedNodeId === node.id}
                  >
                    {node.label}
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

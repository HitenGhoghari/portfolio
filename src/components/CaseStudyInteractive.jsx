import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, ShieldAlert, MessageSquare, Terminal } from "lucide-react";

function TelcoExplorer() {
  const [segment, setSegment] = useState("contract");

  const segments = {
    contract: {
      label: "Contract Type",
      test: "Chi-Square Test of Independence · Verified Repository Segment",
      note: "Month-to-month subscribers churn at roughly four times the rate of one-year contracts and fourteen times that of two-year contracts.",
      bars: [
        { name: "Month-to-month", rate: 43, label: "~43% churn", tone: "gold" },
        { name: "One-year contract", rate: 11, label: "~11% churn", tone: "blue" },
        { name: "Two-year contract", rate: 3, label: "~3% churn", tone: "muted" }
      ]
    },
    internet: {
      label: "Internet Service",
      test: "Chi-Square Test of Independence · Service Tier Comparison",
      note: "Fiber optic customers show substantially higher churn than DSL customers, pointing toward pricing sensitivity or service-expectation gaps.",
      bars: [
        { name: "Fiber optic", rate: 42, label: "~42% churn", tone: "gold" },
        { name: "DSL", rate: 19, label: "~19% churn", tone: "blue" }
      ]
    },
    payment: {
      label: "Payment Method",
      test: "Chi-Square Test of Independence · Billing Friction Signal",
      note: "Electronic check users exhibit ~45% churn—noticeably above customers enrolled in automatic payment methods.",
      bars: [
        { name: "Electronic check", rate: 45, label: "~45% churn", tone: "gold" },
        { name: "Automatic payment methods", rate: 18, label: "Substantially lower (qualitative baseline)", tone: "blue", qualitative: true }
      ]
    }
  };

  const active = segments[segment];

  return (
    <div className="interactive-lab">
      <div className="lab-header">
        <div>
          <span className="lab-eyebrow">INTERACTIVE SEGMENT EXPLORER</span>
          <strong>Inspect verified churn drivers across 7,043 customer records</strong>
        </div>
        <div className="lab-tabs" role="tablist" aria-label="Select churn segment dimension">
          {Object.entries(segments).map(([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={segment === key}
              className={`lab-tab ${segment === key ? "is-active" : ""}`}
              onClick={() => setSegment(key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-body" aria-live="polite">
        <span className="lab-test-meta">{active.test}</span>
        <div className="lab-bars">
          {active.bars.map((bar) => (
            <div className="lab-bar-row" key={bar.name}>
              <div className="lab-bar-label">
                <span>{bar.name}</span>
                <strong>{bar.label}</strong>
              </div>
              <div className="lab-bar-track">
                {bar.qualitative ? (
                  <span className="lab-bar-qualitative">Lower observed rate — see repository charts for exact breakdown</span>
                ) : (
                  <motion.span
                    className={`lab-bar-fill tone-${bar.tone}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: bar.rate / 100 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="lab-takeaway">{active.note}</p>
      </div>
    </div>
  );
}

function CookieCatsExplorer() {
  const [metric, setMetric] = useState("retention_7");

  const metrics = {
    retention_1: {
      title: "1-Day Retention (retention_1)",
      gate30: 44.82,
      gate40: 44.23,
      delta: "−0.59 pp",
      pValue: "0.075",
      verdict: "Fail to reject H₀ · Not statistically significant",
      explanation:
        "Moving the progression gate from level 30 to level 40 produced only a −0.59 percentage-point shift at day 1 (p = 0.075), indistinguishable from random variation."
    },
    retention_7: {
      title: "7-Day Retention (retention_7)",
      gate30: 19.02,
      gate40: 18.2,
      delta: "−0.82 pp",
      pValue: "0.0016",
      verdict: "Reject H₀ · Statistically significant, small practical effect",
      explanation:
        "At day 7, gate_40 trails gate_30 by −0.82 percentage points (~370 fewer retained users out of ~44,700). Even though p = 0.0016 is significant due to the 90,189-player sample size, the <1 pp effect does not justify moving the paywall without ARPU evidence."
    }
  };

  const active = metrics[metric];

  return (
    <div className="interactive-lab">
      <div className="lab-header">
        <div>
          <span className="lab-eyebrow">INTERACTIVE A/B EXPERIMENT COMPARISON</span>
          <strong>gate_30 (44,700 players) vs. gate_40 (45,489 players)</strong>
        </div>
        <div className="lab-tabs" role="tablist" aria-label="Select retention metric">
          <button
            type="button"
            role="tab"
            aria-selected={metric === "retention_1"}
            className={`lab-tab ${metric === "retention_1" ? "is-active" : ""}`}
            onClick={() => setMetric("retention_1")}
          >
            Day-1 Retention
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={metric === "retention_7"}
            className={`lab-tab ${metric === "retention_7" ? "is-active" : ""}`}
            onClick={() => setMetric("retention_7")}
          >
            Day-7 Retention
          </button>
        </div>
      </div>

      <div className="lab-body" aria-live="polite">
        <span className="lab-test-meta">{active.verdict}</span>
        <div className="lab-bars">
          <div className="lab-bar-row">
            <div className="lab-bar-label">
              <span>Control · gate_30</span>
              <strong>{active.gate30.toFixed(2)}%</strong>
            </div>
            <div className="lab-bar-track">
              <motion.span
                className="lab-bar-fill tone-gold"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: active.gate30 / 100 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          </div>
          <div className="lab-bar-row">
            <div className="lab-bar-label">
              <span>Treatment · gate_40</span>
              <strong>{active.gate40.toFixed(2)}%</strong>
            </div>
            <div className="lab-bar-track">
              <motion.span
                className="lab-bar-fill tone-violet"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: active.gate40 / 100 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          </div>
        </div>

        <div className="ab-stat-pills">
          <span>
            DELTA: <strong>{active.delta}</strong>
          </span>
          <span>
            CHI-SQUARE P-VALUE: <strong>{active.pValue}</strong>
          </span>
          <span>
            DECISION: <strong>Keep gate_30</strong>
          </span>
        </div>
        <p className="lab-takeaway">{active.explanation}</p>
      </div>
    </div>
  );
}

function LavanyaExplorer({ liveUrl }) {
  const [selectedRoute, setSelectedRoute] = useState("/");

  const routes = [
    { path: "/", title: "Home Showcase", detail: "Custom fading Preloader, Hero, auto-scrolling Gallery carousel, FilmsSection, Testimonials & InstagramSection." },
    { path: "/photography", title: "Photography Archive", detail: "Curated photography collections pulled from centralized src/data.js and delivered via Cloudinary photoSrc()." },
    { path: "/editorial", title: "Infinite-Scroll Editorial", detail: "Endless editorial masonry wall using native scrollTop loop positioning and IntersectionObserver reveal hooks." },
    { path: "/films", title: "Wedding Films", detail: "Cloudinary ambient background video paired with embedded YouTube film players." },
    { path: "/enquiry", title: "Validated Client Enquiry", detail: "Client-validated enquiry workflow posting directly via Web3Forms with zero custom backend." },
    { path: "/project/:slug", title: "Project Detail + Scroll Restore", detail: "Returning to / triggers a useLayoutEffect requestAnimationFrame loop so saved home scroll position restores invisibly." }
  ];

  const active = routes.find((r) => r.path === selectedRoute) || routes[0];

  return (
    <div className="interactive-lab">
      <div className="lab-header">
        <div>
          <span className="lab-eyebrow">INTERACTIVE ROUTE &amp; UX ARCHITECTURE</span>
          <strong>Explore verified routes &amp; frontend engineering patterns</strong>
        </div>
        {liveUrl && (
          <a className="lab-live-link" href={liveUrl} target="_blank" rel="noopener noreferrer">
            Open live site <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="lab-tabs" role="tablist" aria-label="Inspect Lavanya Memories routes">
        {routes.map((route) => (
          <button
            key={route.path}
            type="button"
            role="tab"
            aria-selected={selectedRoute === route.path}
            className={`lab-tab ${selectedRoute === route.path ? "is-active" : ""}`}
            onClick={() => setSelectedRoute(route.path)}
          >
            {route.path}
          </button>
        ))}
      </div>

      <div className="lab-body" aria-live="polite">
        <span className="lab-test-meta">VERIFIED ROUTE · {active.path}</span>
        <h4 className="lab-subhead">{active.title}</h4>
        <p className="lab-takeaway">{active.detail}</p>
      </div>
    </div>
  );
}

// Mirrors core/dialogue.py regex rules from HitenGhoghari/TRAVIS-1
const SAFETY_PATTERNS = [
  /\b(shut\s*down|restart|reboot|log\s*off|format|delete all)\b/,
  /\b(erase|wipe|destroy|remove everything)\b/,
  /\b(empty (the )?recycle bin)\b/
];

const TASK_PATTERNS = [
  /\b(open|close|launch|start|stop|play|pause|mute|unmute)\b/,
  /\b(set|create|cancel|delete|remind|timer|alarm)\b/,
  /\b(what('?s| is) the (time|date|weather|news|battery))\b/,
  /\b(remember|recall|note|copy|clipboard|screenshot)\b/,
  /\b(brightness|volume|system info|battery)\b/
];

const SOCIAL_PATTERNS = [
  /\b(hi|hello|hey|good morning|good evening|good night)\b/,
  /\b(how are you|how'?s it going|what'?s up|how do you feel)\b/,
  /\b(thank you|thanks|nice job|well done|good work)\b/,
  /\b(joke|funny|make me laugh|tell me something interesting)\b/,
  /\b(you'?re (great|awesome|cool|amazing)|i like you)\b/,
  /\b(goodbye|bye|see you|good night)\b/
];

function classifyPosturePreview(input) {
  const text = input.toLowerCase().trim();
  if (!text) return "social";
  if (SAFETY_PATTERNS.some((re) => re.test(text))) return "safety";
  if (TASK_PATTERNS.some((re) => re.test(text))) return "task";
  if (SOCIAL_PATTERNS.some((re) => re.test(text))) return "social";
  if (text.includes("?") || /^(what|who|where|when|why|how)\b/.test(text)) return "task";
  return "social";
}

function TravisPostureSimulator() {
  const presets = [
    "Hey Travis, how's it going?",
    "What's the weather in Surat?",
    "Remind me to stretch at 8 AM",
    "Restart computer"
  ];
  const [utterance, setUtterance] = useState(presets[1]);

  const posture = useMemo(() => classifyPosturePreview(utterance), [utterance]);

  const postureMeta = {
    social: {
      badge: "SOCIAL POSTURE",
      voice: "Piper Social (en_US-lessac-medium) or Kokoro",
      rule: "Warm, brief, lightly witty. Matches user mood without launching an unrequested system task.",
      icon: MessageSquare
    },
    task: {
      badge: "TASK POSTURE",
      voice: "Piper Social / Kokoro + 11 Skill Modules",
      rule: "Concise and efficient. Checks 88 local commands first; falls back to Groq LLM + local RAG facts if unmatched.",
      icon: Terminal
    },
    safety: {
      badge: "SAFETY POSTURE",
      voice: "Piper Safety (en_US-ryan-high) · Neutral Tone",
      rule: "Explicit and formal. Triggers 3-layer shutdown guard with a 120-second cancellable confirmation window.",
      icon: ShieldAlert
    }
  };

  const info = postureMeta[posture];
  const Icon = info.icon;

  return (
    <div className="interactive-lab">
      <div className="lab-header">
        <div>
          <span className="lab-eyebrow">INTERACTIVE DIALOGUE POSTURE PREVIEW (CORE/DIALOGUE.PY)</span>
          <strong>Test how T.R.A.V.I.S. classifies spoken requests before routing</strong>
        </div>
      </div>

      <div className="lab-tabs" role="group" aria-label="Sample voice commands">
        {presets.map((sample) => (
          <button
            key={sample}
            type="button"
            className={`lab-tab ${utterance === sample ? "is-active" : ""}`}
            onClick={() => setUtterance(sample)}
          >
            &ldquo;{sample}&rdquo;
          </button>
        ))}
      </div>

      <div className="travis-input-row">
        <label htmlFor="travis-sim-input" className="visually-hidden">
          Test spoken command text
        </label>
        <input
          id="travis-sim-input"
          type="text"
          value={utterance}
          onChange={(e) => setUtterance(e.target.value)}
          placeholder="Type any spoken phrase (e.g. 'restart computer' or 'hello')…"
        />
      </div>

      <div className={`lab-body travis-posture-box posture-${posture}`} aria-live="polite">
        <div className="travis-posture-head">
          <Icon size={16} aria-hidden="true" />
          <strong>{info.badge}</strong>
          <span>{info.voice}</span>
        </div>
        <p className="lab-takeaway">{info.rule}</p>
      </div>
    </div>
  );
}

export default function CaseStudyInteractive({ project }) {
  if (project.slug === "telco-churn") return <TelcoExplorer />;
  if (project.slug === "mobile-games-ab") return <CookieCatsExplorer />;
  if (project.slug === "lavanya-memories") return <LavanyaExplorer liveUrl={project.liveUrl} />;
  if (project.slug === "travis") return <TravisPostureSimulator />;
  return null;
}

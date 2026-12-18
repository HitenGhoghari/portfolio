import { ArrowLeft, ArrowUpRight, Github, Mail } from "lucide-react";
import { motion } from "framer-motion";

const studies = {
  "telco-churn": {
    number: "01", category: "DATA ANALYTICS", title: "Telco Customer Churn",
    subtitle: "Understanding why customers leave, and where a business can respond.",
    repo: "https://github.com/HitenGhoghari/telco-churn-analysissss",
    stack: ["Python", "Pandas", "Seaborn", "SciPy", "Statistics"],
    overview: "An exploratory analysis of a telecommunications customer dataset, looking for patterns associated with churn and translating those findings into practical retention recommendations.",
    challenge: "Customer churn affects recurring revenue. The analysis set out to understand which customer groups and service choices were associated with a greater likelihood of leaving.",
    approach: ["Inspect and prepare the customer-level data", "Explore churn across customer and service attributes", "Use statistical tests to examine relationships", "Summarise the strongest patterns as business recommendations"],
    findings: ["7,043 customer records analysed", "26.5% overall churn rate", "Month-to-month contracts and fibre-optic service were among the higher-churn segments"],
    conclusion: "The analysis points to contract type and service experience as useful areas for retention attention. The findings are associations in the dataset, not proof that any single factor causes churn.",
    metrics: [{ value: "7,043", label: "CUSTOMER RECORDS" }, { value: "26.5%", label: "OBSERVED CHURN" }, { value: "05", label: "RECOMMENDATIONS" }],
    chart: "churn"
  },
  "mobile-games-ab": {
    number: "02", category: "EXPERIMENTAL ANALYSIS", title: "Mobile Games A/B Test",
    subtitle: "Did moving the first gate improve player retention? The data says not meaningfully.",
    repo: "https://github.com/HitenGhoghari/mobile-games-a-b-testing",
    stack: ["Python", "Pandas", "SciPy", "A/B Testing", "Statistics"],
    overview: "An analysis of the Cookie Cats mobile game experiment, comparing player retention when the progression gate appeared at level 30 versus level 40.",
    challenge: "The product question was whether moving the gate later would change player retention. The analysis focused on comparing the experiment groups and interpreting both statistical and practical significance.",
    approach: ["Inspect the experiment data and treatment groups", "Compare retention outcomes between gate placements", "Apply statistical testing to evaluate the observed difference", "Interpret the size of the effect in a product context"],
    findings: ["90,189 players included in the analysis", "The 7-day retention result for the later gate was lower by about 0.82 percentage points", "The observed difference was statistically significant, but small in practical terms"],
    conclusion: "Based on the measured retention outcome, the analysis recommended keeping the gate at level 30 rather than moving it to level 40. Statistical significance alone does not mean an effect is large enough to matter operationally.",
    metrics: [{ value: "90,189", label: "PLAYERS ANALYSED" }, { value: "−0.82 pp", label: "7-DAY RETENTION CHANGE" }, { value: "30", label: "RECOMMENDED GATE LEVEL" }],
    chart: "ab"
  },
  "lavanya-memories": {
    number: "03", category: "WEB DEVELOPMENT", title: "Lavanya Memories",
    subtitle: "A photography portfolio shaped around visual storytelling and an elegant browsing experience.",
    repo: "https://github.com/HitenGhoghari/lavanya_memories",
    stack: ["React", "Vite", "Framer Motion", "CSS"],
    overview: "A web portfolio for photography, where the interface needs to let the images lead. The project explores how layout, typography, motion and responsive behaviour can support a memorable visual presentation.",
    challenge: "Photography websites need to make imagery feel central without making navigation, services or enquiries difficult to find. The design challenge is balancing atmosphere with clarity.",
    approach: ["Build the interface as reusable React components", "Use typography and spacing to create an editorial visual hierarchy", "Use motion to support transitions rather than distract from photographs", "Design layouts to adapt to desktop and mobile screens"],
    findings: ["React and Vite form the frontend foundation", "Framer Motion is used for interface animation", "The experience prioritises photography presentation and straightforward navigation"],
    conclusion: "The project demonstrates frontend implementation and visual design decisions for an image-led website. A deeper technical breakdown can be added as the repository's individual components and deployment are documented.",
    metrics: [{ value: "React", label: "UI FRAMEWORK" }, { value: "Vite", label: "BUILD TOOL" }, { value: "Motion", label: "INTERACTION LAYER" }],
    chart: "none"
  },
  "travis": {
    number: "04", category: "PYTHON • AI ASSISTANT", title: "T.R.A.V.I.S.",
    subtitle: "Exploring voice interaction through a modular Python assistant.",
    repo: "https://github.com/HitenGhoghari/TRAVIS-1",
    stack: ["Python", "Groq", "Speech Recognition", "Text-to-Speech"],
    overview: "A Python voice-assistant project exploring the interaction loop between spoken input, AI-generated responses and spoken output, supported by separate command and assistant modules.",
    challenge: "A useful voice assistant needs more than a model response. It must receive input, interpret intent, decide what action to take and communicate the result in a way that feels coherent.",
    approach: ["Capture spoken input through speech-recognition tooling", "Connect conversational requests to an AI response layer", "Return responses through text-to-speech", "Organise assistant capabilities into command-oriented modules"],
    findings: ["Python is the main implementation language", "The project integrates Groq for AI responses", "Speech input and text-to-speech create a voice-based interaction flow"],
    conclusion: "T.R.A.V.I.S. is an exploration of modular assistant design and voice interaction. Specific command coverage and runtime behaviour should be described against the current code and tested environment rather than assumed from the project concept.",
    metrics: [{ value: "Python", label: "CORE LANGUAGE" }, { value: "Groq", label: "AI INTEGRATION" }, { value: "Voice", label: "INTERACTION MODEL" }],
    chart: "none"
  }
};

function MetricStrip({ metrics }) {
  return <div className="case-metrics">{metrics.map((m) => <div className="case-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>;
}

function VisualEvidence({ type }) {
  if (type === "churn") return <div className="evidence-panel"><div className="evidence-heading"><span>CHURN SNAPSHOT</span><span>DATASET OVERVIEW</span></div><div className="evidence-big">26.5% <small>overall churn</small></div><div className="evidence-track"><span style={{ width: "26.5%" }} /></div><div className="evidence-legend"><span><i className="legend-churn" /> Churned · 26.5%</span><span><i className="legend-retained" /> Retained · 73.5%</span></div><p className="evidence-footnote">Share of records labelled as churned in the analysed dataset.</p></div>;
  if (type === "ab") return <div className="evidence-panel"><div className="evidence-heading"><span>EXPERIMENT RESULT</span><span>7-DAY RETENTION</span></div><div className="ab-bars"><div><span>Gate level 30</span><div className="ab-track"><i style={{ width: "100%" }} /></div></div><div><span>Gate level 40</span><div className="ab-track"><i style={{ width: "98.8%" }} /></div></div></div><div className="evidence-delta">−0.82 <small>percentage points for the level-40 group</small></div><p className="evidence-footnote">Relative visual comparison only. The chart is illustrative of the reported difference, not a reproduction of raw retention rates.</p></div>;
  return <div className="evidence-panel evidence-abstract"><div className="abstract-orbit orbit-a"/><div className="abstract-orbit orbit-b"/><span>{type === "none" ? "BUILD NOTES" : "PROJECT SYSTEM"}</span></div>;
}

export default function CaseStudy({ slug }) {
  const project = studies[slug];
  if (!project) return <main className="case-not-found"><a href="/">← Back to portfolio</a><h1>That project isn't in this archive.</h1></main>;
  return <div className="case-page">
    <header className="case-nav"><a className="case-brand" href="/">HG<span>.</span><small>EVENT HORIZON</small></a><a className="case-back" href="/#projects"><ArrowLeft size={15}/> ALL PROJECTS</a></header>
    <main>
      <section className="case-hero"><div className="case-hero-glow"/><div className="case-hero-inner"><div className="case-eyebrow">MISSION {project.number} <i/> {project.category}</div><motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>{project.title}</motion.h1><p>{project.subtitle}</p><div className="case-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div><div className="case-hero-actions"><a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer">View source code <Github size={15}/></a><a className="case-text-link" href="/#projects">Back to selected work <ArrowLeft size={14}/></a></div></div><div className="case-hero-index">CASE FILE / {project.number}</div></section>
      <section className="case-body"><div className="case-main-column">
        <div className="case-section"><span className="case-section-label">01 / OVERVIEW</span><h2>The question<br/><em>behind the work.</em></h2><p className="case-lead">{project.overview}</p></div>
        <div className="case-section"><span className="case-section-label">02 / THE CHALLENGE</span><h2>What needed<br/><em>to be understood.</em></h2><p>{project.challenge}</p></div>
        <div className="case-section"><span className="case-section-label">03 / APPROACH</span><h2>How I approached it.</h2><ol className="case-steps">{project.approach.map((step, i) => <li key={step}><span>0{i+1}</span>{step}</li>)}</ol></div>
        <div className="case-section"><span className="case-section-label">04 / FINDINGS</span><h2>What the work<br/><em>revealed.</em></h2><ul className="case-findings">{project.findings.map(item => <li key={item}>{item}</li>)}</ul><VisualEvidence type={project.chart}/></div>
        <div className="case-section"><span className="case-section-label">05 / CONCLUSION</span><h2>What I took<br/><em>away.</em></h2><p>{project.conclusion}</p></div>
      </div><aside className="case-aside"><span className="case-section-label">AT A GLANCE</span><MetricStrip metrics={project.metrics}/><div className="case-aside-card"><span>PROJECT REPOSITORY</span><a href={project.repo} target="_blank" rel="noreferrer">Open on GitHub <ArrowUpRight size={14}/></a></div><div className="case-aside-card"><span>HAVE A QUESTION?</span><a href="mailto:hitenghoghari@gmail.com">Let's talk <Mail size={14}/></a></div></aside></section>
      <section className="case-next"><span>END OF CASE FILE</span><h2>Curiosity keeps<br/><em>the work moving.</em></h2><a className="button button-primary" href="/#projects">Explore other projects <ArrowUpRight size={16}/></a></section>
    </main>
    <footer className="case-footer"><a href="/">HG<span>.</span></a><span>© {new Date().getFullYear()} HITEN GHOGHARI</span><a href="/#contact">CONTACT ↗</a></footer>
  </div>;
}

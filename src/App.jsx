import {useEffect, useMemo, useState, useRef} from "react";
import CaseStudy from "./CaseStudy.jsx";
import GitHubObservatory from "./GitHubObservatory.jsx";
import AstronomyJournal from "./AstronomyJournal.jsx";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, BarChart3, Telescope, ExternalLink, Database, Terminal, Search, Command, CornerDownLeft, FileText, Download
} from "lucide-react";

const projects = [
  {
    number: "01",
    slug: "telco-churn",
    type: "DATA ANALYTICS",
    title: "Telco Customer Churn",
    description: "Finding the signals behind customer churn through exploratory analysis, statistical testing and practical business recommendations.",
    stack: ["Python", "Pandas", "Seaborn", "SciPy"],
    metric: "7,043",
    metricLabel: "customer records",
    href: "https://github.com/HitenGhoghari/telco-churn-analysissss",
    accent: "blue"
  },
  {
    number: "02",
    slug: "mobile-games-ab",
    type: "EXPERIMENTAL ANALYSIS",
    title: "Mobile Games A/B Test",
    description: "Analysing the Cookie Cats gate-placement experiment to understand retention, statistical significance and practical impact.",
    stack: ["Python", "Pandas", "SciPy", "Statistics"],
    metric: "90,189",
    metricLabel: "players analysed",
    href: "https://github.com/HitenGhoghari/mobile-games-a-b-testing",
    accent: "violet"
  },
  {
    number: "03",
    slug: "lavanya-memories",
    type: "WEB DEVELOPMENT",
    title: "Lavanya Memories",
    description: "A photography portfolio experience built around visual storytelling, elegant presentation and considered interactions.",
    stack: ["React", "Vite", "Framer Motion", "CSS"],
    metric: "WEB",
    metricLabel: "experience design",
    href: "https://github.com/HitenGhoghari/lavanya_memories",
    accent: "gold"
  },
  {
    number: "04",
    slug: "travis",
    type: "PYTHON • AI ASSISTANT",
    title: "T.R.A.V.I.S.",
    description: "A modular voice-assistant project exploring speech interaction, AI responses, command handling and persistent context.",
    stack: ["Python", "Groq", "Speech", "TTS"],
    metric: "AI",
    metricLabel: "voice assistant",
    href: "https://github.com/HitenGhoghari/TRAVIS-1",
    accent: "blue"
  }
];

const skillGroups = [
  { icon: BarChart3, title: "Data & Analytics", items: "Python · Pandas · NumPy · Matplotlib · Seaborn · SciPy · EDA · Statistics" },
  { icon: Code2, title: "Development", items: "HTML · CSS · JavaScript · React · C · C++ · Java" },
  { icon: Database, title: "Databases", items: "SQL · SQLite" },
  { icon: Terminal, title: "Tools & Workflow", items: "Jupyter Notebook · Git · GitHub · VS Code" }
];

function StarField() {
  return (
    <div className="star-field" aria-hidden="true">
      {Array.from({ length: 58 }, (_, i) => (
        <span key={i} className={`star star-${i % 5}`} style={{
          left: `${(i * 37.7) % 100}%`,
          top: `${(i * 61.3) % 100}%`,
          animationDelay: `${(i % 9) * -0.7}s`
        }} />
      ))}
    </div>
  );
}


function CosmicScrollField() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const haloY = useTransform(scrollYProgress, [0, 1], ["10vh", "-18vh"]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.12, 0.82, 1], [0.12, 0.2, 0.16, 0.08]);
  const haloScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.12, 0.98]);

  useEffect(() => {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll(
      'main#main-content > section:not(.hero), main#main-content > .observatory-nav-section'
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("gravity-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });

    sections.forEach((section) => {
      section.classList.add("gravity-reveal-ready");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <div className="cosmic-scroll-field" aria-hidden="true">
      {!reduceMotion && (
        <motion.div
          className="cosmic-scroll-halo"
          style={{ y: haloY, opacity: haloOpacity, scale: haloScale }}
        />
      )}
      <div className="cosmic-progress-track">
        <motion.span
          className="cosmic-progress-fill"
          style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
        />
      </div>
      <span className="cosmic-progress-caption">FIELD POSITION</span>
    </div>
  );
}


function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const homePrefix = window.location.pathname.replace(/\/+$/, "") === "/resume" ? "/" : "";
  const commands = useMemo(() => [
    { label: "Home", detail: "Return to the beginning", href: `${homePrefix}#top`, keywords: "home start" },
    { label: "About me", detail: "Background and curiosity", href: `${homePrefix}#about`, keywords: "about profile story" },
    { label: "Skills & toolkit", detail: "Technologies and methods", href: `${homePrefix}#skills`, keywords: "skills tools technology" },
    { label: "Selected projects", detail: "Explore project work", href: `${homePrefix}#projects`, keywords: "projects portfolio work" },
    { label: "GitHub observatory", detail: "Repositories and activity", href: `${homePrefix}#observatory`, keywords: "github repositories code" },
    { label: "Astronomy", detail: "A personal interest", href: `${homePrefix}#astronomy`, keywords: "space astronomy hobby" },
    { label: "Journal", detail: "Explore discoveries and topics", href: `${homePrefix}#astronomy-journal`, keywords: "journal discovery nasa" },
    { label: "Experience", detail: "Education and experience", href: `${homePrefix}#experience`, keywords: "education internship experience" },
    { label: "Resume", detail: "View or download my resume", href: "/resume", external: false, keywords: "cv pdf download curriculum vitae" },
    { label: "Contact", detail: "Get in touch by email", href: `${homePrefix}#contact`, keywords: "contact email" },
    { label: "GitHub profile", detail: "Open my GitHub profile", href: "https://github.com/HitenGhoghari", external: true, keywords: "github source repositories" },
    { label: "LinkedIn profile", detail: "Open my LinkedIn profile", href: "https://www.linkedin.com/in/hitenghoghari/", external: true, keywords: "linkedin professional" },
    { label: "Email me", detail: "Write an email", href: "mailto:hitenghoghari@gmail.com", external: true, keywords: "email message" }
  ], []);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? commands.filter(item => `${item.label} ${item.detail} ${item.keywords}`.toLowerCase().includes(term)) : commands;
  }, [commands, query]);
  const openCommand = (item) => {
    if (!item) return;
    if (item.external) window.open(item.href, "_blank", "noopener,noreferrer");
    else if (item.href.startsWith("/")) window.location.href = item.href;
    else window.location.hash = item.href;
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeys = (event) => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); onClose(); return; }
      if (event.key === "ArrowDown") { event.preventDefault(); event.stopPropagation(); setActive(v => Math.min(v + 1, Math.max(filtered.length - 1, 0))); return; }
      if (event.key === "ArrowUp") { event.preventDefault(); event.stopPropagation(); setActive(v => Math.max(v - 1, 0)); return; }
      if (event.key === "Enter") { event.preventDefault(); event.stopPropagation(); openCommand(filtered[active]); }
    };
    window.addEventListener("keydown", handleKeys, true);
    return () => window.removeEventListener("keydown", handleKeys, true);
  }, [open, onClose, filtered, active]);

  useEffect(() => { if (active >= filtered.length) setActive(Math.max(filtered.length - 1, 0)); }, [active, filtered.length]);

  // Keep the keyboard-highlighted option visible inside the scrollable results panel.
  useEffect(() => {
    if (!open) return;
    const activeOption = resultsRef.current?.querySelector(".command-result.is-active");
    activeOption?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }, [active, filtered.length, open]);
  if (!open) return null;
  return (
    <div className="command-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="command-dialog" role="dialog" aria-modal="true" aria-labelledby="command-title">
        <h2 id="command-title" className="visually-hidden">Navigation command menu</h2>
        <div className="command-search">
          <Search size={18} aria-hidden="true" />
          <input ref={inputRef} type="text" autoComplete="off" autoCorrect="off" spellCheck="false" value={query}
            onChange={event => { setQuery(event.target.value); setActive(0); }}
            placeholder="Where would you like to go?" aria-label="Search commands" aria-controls="command-results" />
          <kbd>ESC</kbd>
        </div>
        <div id="command-results" ref={resultsRef} className="command-results" aria-label="Navigation commands">
          {filtered.length ? filtered.map((item, index) => (
            <button type="button" className={`command-result ${active === index ? "is-active" : ""}`} key={item.label}
              id={`command-option-${index}`} onMouseEnter={() => setActive(index)} onClick={() => openCommand(item)} aria-label={`${item.label}: ${item.detail}`}>
              <span className="command-result-icon">{item.external ? <ExternalLink size={15} /> : <ArrowUpRight size={15} />}</span>
              <span><strong>{item.label}</strong><small>{item.detail}</small></span>
              {active === index && <CornerDownLeft size={14} className="command-enter" />}
            </button>
          )) : <p className="command-empty">No matching destination. Try another search.</p>}
        </div>
        <div className="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open</span><span><kbd>ESC</kbd> Close</span></div>
      </section>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);
  const homePrefix = window.location.pathname.replace(/\/+$/, "") === "/resume" ? "/" : "";
  const links = [["About", `${homePrefix}#about`], ["Skills", `${homePrefix}#skills`], ["Projects", `${homePrefix}#projects`], ["Experience", `${homePrefix}#experience`], ["Journal", `${homePrefix}#astronomy-journal`], ["Resume", "/resume"], ["GitHub", `${homePrefix}#observatory`], ["Contact", `${homePrefix}#contact`]];
  useEffect(() => {
    if (!open) return;
    const handleOutsidePointer = (event) => {
      if (!navRef.current?.contains(event.target) && !menuToggleRef.current?.contains(event.target)) setOpen(false);
    };
    const handleEscape = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);
  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setPaletteOpen(value => !value); }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a className="brand" href={homePrefix ? "/#top" : "#top"} aria-label="Hiten Ghoghari home">
          <span className="brand-mark">HG<span>.</span></span>
          <span className="brand-caption">PERSONAL UNIVERSE</span>
        </a>
        <nav ref={navRef} id="primary-navigation" className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="nav-command" onClick={() => { setPaletteOpen(true); setOpen(false); }} aria-label="Open command menu"><Search size={13} /><kbd>⌘ K</kbd></button>
          <a className="nav-contact" href={`${homePrefix}#contact`} onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
        <button ref={menuToggleRef} className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-controls="primary-navigation" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

function SectionLabel({ children }) {
  return <div className="section-label"><i />{children}</div>;
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero" id="top">
      <StarField />
      <div className="cosmic-depth" aria-hidden="true" />
      <div className="hero-cosmos" aria-hidden="true">
        <img src="/images/gargantua-inspired.png" alt="" fetchPriority="high" />
        <span className="lensing-glow" />
      </div>
      <div className="hero-scene-meta" aria-hidden="true">
        <span>DEEP FIELD / 001</span>
        <i />
        <span>GRAVITATIONAL LENSING</span>
      </div>
      <motion.div
        className="hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line" /></div>
        <p className="hero-pretitle">A CURIOUS MIND. NO FIXED HORIZON.</p>
        <h1>Hiten<br /><em>Ghoghari.</em></h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-role">Developer <span>+</span> Data Analyst</p>
            <p className="hero-description">I turn ideas into digital experiences<br className="desktop-break" /> and data into meaningful direction.</p>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <ArrowUpRight size={16} /></a>
            <a className="text-link" href="/resume"><FileText size={14} /> View resume <ArrowUpRight size={14} /></a>
            <a className="text-link" href="#about">Discover my story <ArrowDown size={14} /></a>
          </div>
        </div>
      </motion.div>
      <div className="hero-coordinate"><span>21°10' N</span><span>72°49' E</span><span className="coordinate-divider" /><span>SURAT, INDIA</span></div>
      <div className="hero-side-note">SCROLL TO EXPLORE <span /></div>
    </section>
  );
}


const observatoryDestinations = [
  { id: "about", number: "01", title: "The Observer", detail: "Who I am", x: "50%", y: "7%" },
  { id: "skills", number: "02", title: "The Toolkit", detail: "Skills & methods", x: "79%", y: "21%" },
  { id: "projects", number: "03", title: "Research Stations", detail: "Selected projects", x: "91%", y: "50%" },
  { id: "observatory", number: "04", title: "Deep Space Network", detail: "GitHub activity", x: "79%", y: "79%" },
  { id: "astronomy", number: "05", title: "Cosmic Archive", detail: "Astronomy", x: "50%", y: "93%" },
  { id: "astronomy-journal", number: "06", title: "Field Notes", detail: "NASA image journal", x: "21%", y: "79%" },
  { id: "experience", number: "07", title: "Mission History", detail: "Education & experience", x: "9%", y: "50%" },
  { id: "contact", number: "08", title: "Transmission", detail: "Get in touch", x: "21%", y: "21%" }
];

function ObservatoryNavigation() {
  const [activeDestination, setActiveDestination] = useState("about");
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const targets = observatoryDestinations
      .map((destination) => document.getElementById(destination.id))
      .filter(Boolean);

    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveDestination(visible[0].target.id);
    }, {
      root: null,
      rootMargin: "-32% 0px -48% 0px",
      threshold: [0, 0.15, 0.35, 0.6]
    });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const handleDestinationClick = (id) => {
    setActiveDestination(id);
    setHasInteracted(true);
  };

  return (
    <section className="observatory-nav-section" aria-labelledby="observatory-nav-title">
      <div className="observatory-nav-heading">
        <div>
          <div className="section-label"><i /> NAVIGATION ARRAY</div>
          <h2 id="observatory-nav-title">Choose your <em>coordinates.</em></h2>
        </div>
        <p>Eight destinations. One universe.<br />Select a station to explore.</p>
      </div>

      <div className="orbital-map" aria-label="Interactive portfolio destination map">
        <div className="orbital-ring orbital-ring-outer" aria-hidden="true" />
        <div className="orbital-ring orbital-ring-middle" aria-hidden="true" />
        <div className="orbital-ring orbital-ring-inner" aria-hidden="true" />
        <div className="orbital-crosshair orbital-crosshair-horizontal" aria-hidden="true" />
        <div className="orbital-crosshair orbital-crosshair-vertical" aria-hidden="true" />
        <div className="orbital-hub" aria-hidden="true">
          <span className="orbital-hub-overline">PERSONAL UNIVERSE</span>
          <strong>EH<span>.</span></strong>
          <span className="orbital-hub-caption">EVENT HORIZON</span>
          <i />
        </div>

        {observatoryDestinations.map((destination) => (
          <a
            key={destination.id}
            href={`#${destination.id}`}
            className={`orbital-destination ${activeDestination === destination.id ? "is-active" : ""}`}
            style={{ "--node-x": destination.x, "--node-y": destination.y }}
            onClick={() => handleDestinationClick(destination.id)}
            aria-current={activeDestination === destination.id ? "location" : undefined}
          >
            <span className="orbital-node">
              <span className="orbital-node-core" />
            </span>
            <span className="orbital-destination-copy">
              <small>{destination.number} / DESTINATION</small>
              <strong>{destination.title}</strong>
              <span>{destination.detail}</span>
            </span>
          </a>
        ))}
        <span className="orbital-map-coordinate orbital-map-coordinate-a" aria-hidden="true">RA 00H 42M</span>
        <span className="orbital-map-coordinate orbital-map-coordinate-b" aria-hidden="true">DECLINATION +41°</span>
      </div>

      <div className="observatory-nav-footer">
        <span><i className="observatory-live-dot" /> {hasInteracted ? "DESTINATION SELECTED" : "SYSTEM ONLINE"}</span>
        <span>ACTIVE: {observatoryDestinations.find((item) => item.id === activeDestination)?.title.toUpperCase() || "THE OBSERVER"}</span>
        <a href="/resume">PROFESSIONAL PROFILE <ArrowUpRight size={13} /></a>
      </div>

      <nav className="orbital-mobile-list" aria-label="Explore portfolio destinations">
        {observatoryDestinations.map((destination) => (
          <a
            key={destination.id}
            href={`#${destination.id}`}
            className={activeDestination === destination.id ? "is-active" : ""}
            onClick={() => handleDestinationClick(destination.id)}
            aria-current={activeDestination === destination.id ? "location" : undefined}
          >
            <span>{destination.number}</span>
            <span><strong>{destination.title}</strong><small>{destination.detail}</small></span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ))}
        <a className="orbital-mobile-resume" href="/resume">
          <span>CV</span>
          <span><strong>Professional Profile</strong><small>View resume</small></span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </section>
  );
}


function About() {
  return (
    <section className="section about-section" id="about">
      <SectionLabel index="01">THE OBSERVER</SectionLabel>
      <div className="about-grid">
        <h2 className="section-heading">A little curiosity<br />can open <em>whole worlds.</em></h2>
        <div className="about-copy">
          <p className="lead">I'm a BCA student, developer and aspiring data analyst. What connects the things I do is a simple habit: when something catches my attention, I want to understand how it works.</p>
          <p>I enjoy building with code and exploring data, but my curiosity doesn't stop at a screen. I find myself following questions about the deep ocean, human behaviour, the history behind places and objects, and how inventions like computers came to be.</p>
          <p>Astronomy is my strongest hobby. Black holes, galaxies and the scale of the universe fascinate me, but I'm just as interested in discovering something completely unfamiliar. I don't need every interest to become a career; learning about the world is rewarding on its own.</p>
          <div className="curiosity-list" aria-label="Areas of personal curiosity">
            <span className="curiosity-primary">Astronomy <small>strongest interest</small></span>
            <span>Deep ocean</span>
            <span>Human mind & behaviour</span>
            <span>Technology & invention</span>
            <span>History & architecture</span>
            <span>Everyday mysteries</span>
          </div>
          <a className="inline-link" href="https://github.com/HitenGhoghari" target="_blank" rel="noopener noreferrer">Explore what I build <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="about-stats">
        <div><strong>02</strong><span>WAYS OF THINKING</span></div>
        <div><strong>04<span>+</span></strong><span>FEATURED PROJECTS</span></div>
        <div><strong>∞</strong><span>THINGS TO EXPLORE</span></div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionLabel index="02">THE TOOLKIT</SectionLabel>
      <div className="section-intro">
        <h2 className="section-heading">Tools for turning<br /><em>thought into form.</em></h2>
        <p>Not a collection of percentages. Just the technologies and methods I've been learning and applying through coursework and projects.</p>
      </div>
      <div className="skill-grid">
        {skillGroups.map(({ icon: Icon, title, items }, i) => (
          <motion.article className="skill-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.08 }}>
            <div className="skill-card-top"><Icon size={19} strokeWidth={1.5} /><span>0{i + 1}</span></div>
            <h3>{title}</h3>
            <p>{items}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <SectionLabel index="03">MISSION ARCHIVE</SectionLabel>
      <div className="section-intro project-intro">
        <h2 className="section-heading">Selected work.<br /><em>Real questions. Real builds.</em></h2>
        <p>A selection of experiments and projects across analytics, development and applied AI.</p>
      </div>
      <div className="project-list">
        {projects.map((project, i) => (
          <motion.article className={`project-row accent-${project.accent}`} key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay: i * 0.06 }}>
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a className="case-study-link" href={`/projects/${project.slug}`}>Explore case study <ArrowUpRight size={14} /></a>
            </div>
            <div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
            <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight /></a>
          </motion.article>
        ))}
      </div>
      <div className="archive-footer"><span>MORE EXPERIMENTS LIVE ON GITHUB</span><a href="https://github.com/HitenGhoghari" target="_blank" rel="noopener noreferrer">Explore repository <ExternalLink size={14} /></a></div>
    </section>
  );
}

function Astronomy() {
  return (
    <section className="astronomy-section" id="astronomy">
      <div className="astronomy-image" role="img" aria-label="Deep space nebula with stars and glowing clouds" />
      <div className="astronomy-content">
        <SectionLabel index="05">BEYOND THE SCREEN</SectionLabel>
        <p className="astronomy-kicker">A PERSONAL INTEREST</p>
        <h2>Somewhere between<br />science and <em>wonder.</em></h2>
        <p>Astronomy is the subject I return to most. Black holes, galaxies and spacetime keep me asking bigger questions about the universe and our place in it.</p>
        <div className="astronomy-note"><Telescope size={18} /><span>MY STRONGEST HOBBY. A NEVER-ENDING SUBJECT TO EXPLORE.</span></div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionLabel index="07">THE TIMELINE</SectionLabel>
      <div className="section-intro">
        <h2 className="section-heading">Learning by<br /><em>building and doing.</em></h2>
      </div>
      <div className="timeline">
        <div className="timeline-item">
          <span className="timeline-date">2026 — 2027</span>
          <div><h3>Bachelor of Computer Applications</h3><p>C.K. Pithawalla College of Engineering & Technology · Surat</p><span className="timeline-detail">Expected graduation 2027 · CGPA 7.11 / 10 through Semester 4</span></div>
        </div>
        <div className="timeline-item">
          <span className="timeline-date">FEB — MAR 2026</span>
          <div><h3>Backend Development Intern</h3><p>CareerSahi EdTech Pvt. Ltd.</p><span className="timeline-detail">120 internship hours · A+ assessment (50/60)</span></div>
        </div>
        <div className="timeline-item">
          <span className="timeline-date">ONGOING</span>
          <div><h3>Data Analytics Learning</h3><p>Developing practical skills through structured learning, statistical analysis and independent projects.</p><span className="timeline-detail">Python · Pandas · Statistics · Data visualization</span></div>
        </div>
      </div>
      <div className="experience-resume-cta"><div><strong>Want the full overview?</strong><span>Education, experience, selected projects and skills in one document.</span></div><a className="button button-primary" href="/resume">View full resume <ArrowUpRight size={15} /></a></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-stars" aria-hidden="true" />
      <SectionLabel index="08">OPEN CHANNEL</SectionLabel>
      <p className="contact-kicker">HAVE A QUESTION, IDEA OR OPPORTUNITY?</p>
      <h2>Let's make<br /><em>something matter.</em></h2>
      <a className="button button-primary contact-button" href="mailto:hitenghoghari@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
      <div className="contact-meta">
        <a href="mailto:hitenghoghari@gmail.com"><Mail size={16} /> hitenghoghari@gmail.com</a>
        <div className="social-links">
          <a href="https://github.com/HitenGhoghari" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
          <a href="https://www.linkedin.com/in/hitenghoghari/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
        </div>
      </div>
    </section>
  );
}

function ResumePage() {
  return (
    <main id="main-content" className="resume-page" tabIndex={-1}>
      <section className="resume-hero">
        <div className="section-label"><span>CV</span><i /> PROFESSIONAL PROFILE</div>
        <p className="resume-kicker">DEVELOPER + DATA ANALYST</p>
        <h1>Hiten <em>Ghoghari.</em></h1>
        <p className="resume-summary">A concise overview of my education, internship experience, projects and technical toolkit.</p>
        <div className="resume-actions">
          <a className="button button-primary" href="/resume.pdf" download="Hiten-Ghoghari-Resume.pdf"><Download size={16} /> Download PDF</a>
          <a className="text-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF in new tab <ArrowUpRight size={14} /></a>
        </div>
      </section>
      <section className="resume-viewer-section" aria-label="Resume PDF preview">
        <div className="resume-viewer-heading"><span><FileText size={16} /> RESUME PREVIEW</span><span>PDF DOCUMENT</span></div>
        <div className="resume-viewer">
          <iframe title="Hiten Ghoghari resume PDF" src="/resume.pdf#view=FitH" />
        </div>
        <p className="resume-fallback">If the preview does not load in your browser, <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">open the PDF directly</a> or use the download button above.</p>
      </section>
      <section className="resume-quick-facts">
        <article><span>EDUCATION</span><strong>BCA · Expected 2027</strong><small>CGPA 7.11 / 10 through Semester 4</small></article>
        <article><span>EXPERIENCE</span><strong>Backend Development Intern</strong><small>CareerSahi EdTech · 120 hours · A+</small></article>
        <article><span>FOCUS</span><strong>Development + Analytics</strong><small>Python · Statistics · React · SQL</small></article>
      </section>
      <div className="resume-contact-line"><span>LET'S CONNECT</span><a href="mailto:hitenghoghari@gmail.com">hitenghoghari@gmail.com <ArrowUpRight size={14} /></a></div>
    </main>
  );
}

function Footer() {
  const topHref = window.location.pathname.replace(/\/+$/, "") === "/resume" ? "/#top" : "#top";
  return <footer className="site-footer"><a className="footer-brand" href={topHref}>HG<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© {new Date().getFullYear()} HITEN GHOGHARI</span><a href={topHref}>BACK TO TOP ↑</a></footer>;
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/resume") return <><Header /><ResumePage /><Footer /></>;
  if (path.startsWith("/projects/")) {
    return <CaseStudy slug={path.split("/")[2]} />;
  }
  return (
    <>
      <Header />
      <CosmicScrollField />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ObservatoryNavigation />
        <About />
        <Skills />
        <Projects />
        <GitHubObservatory />
        <Astronomy />
        <AstronomyJournal />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

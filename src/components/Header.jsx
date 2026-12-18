import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Command, CornerDownLeft, ExternalLink, Menu, Search, X } from "lucide-react";
import { PROFILE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

function CommandPalette({ open, onClose, currentPath, onNavigate }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const dialogRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const closedByCommandRef = useRef(false);

  const homePrefix = currentPath === "/" ? "" : "/";

  const commands = useMemo(
    () => [
      { label: "Home", detail: "Return to the Event Horizon hero", href: `${homePrefix}#top`, keywords: "home start top hero" },
      { label: "About me", detail: "Background and curiosity", href: `${homePrefix}#about`, keywords: "about profile story observer" },
      { label: "Skills constellation", detail: "Interactive technologies & statistics map", href: `${homePrefix}#skills`, keywords: "skills tools technology constellation python pandas numpy scipy sql react javascript statistics" },
      { label: "Selected projects", detail: "Case studies across analytics & builds", href: `${homePrefix}#projects`, keywords: "projects portfolio work case studies" },
      { label: "Telco Customer Churn", detail: "Case study 01 · Python & SciPy", href: "/projects/telco-churn", keywords: "telco churn analysis python pandas seaborn scipy" },
      { label: "Mobile Games A/B Test", detail: "Case study 02 · Cookie Cats 90k players", href: "/projects/mobile-games-ab", keywords: "ab test cookie cats retention chi-square" },
      { label: "Lavanya Memories", detail: "Case study 03 · React photography site", href: "/projects/lavanya-memories", keywords: "lavanya memories photography react vite" },
      { label: "T.R.A.V.I.S.", detail: "Case study 04 · Modular Python AI assistant", href: "/projects/travis", keywords: "travis python ai voice assistant groq whisper" },
      { label: "GitHub observatory", detail: "Live public repositories and languages", href: `${homePrefix}#observatory`, keywords: "github repositories code observatory" },
      { label: "Astronomy", detail: "Personal interest beyond the screen", href: `${homePrefix}#astronomy`, keywords: "space astronomy hobby black holes astrophysics" },
      { label: "Astronomy journal", detail: "Live NASA image archive explorer", href: `${homePrefix}#astronomy-journal`, keywords: "journal discovery nasa archive space" },
      { label: "Experience & education", detail: "BCA, CareerSahi internship & certifications", href: `${homePrefix}#experience`, keywords: "education bca internship experience careersahi certifications" },
      { label: "Resume", detail: "PDF preview & visual summary", href: "/resume", keywords: "cv pdf download curriculum vitae resume visual" },
      { label: "Contact", detail: "Copy email or start a conversation", href: `${homePrefix}#contact`, keywords: "contact email hiten" },
      { label: "GitHub profile", detail: "Open @HitenGhoghari on GitHub", href: PROFILE.github, external: true, keywords: "github source repositories external" },
      { label: "LinkedIn profile", detail: "Open Hiten Ghoghari on LinkedIn", href: PROFILE.linkedin, external: true, keywords: "linkedin professional external" },
      { label: "Email Hiten", detail: PROFILE.email, href: `mailto:${PROFILE.email}`, external: true, keywords: "email message mailto" }
    ],
    [homePrefix]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term
      ? commands.filter((item) => `${item.label} ${item.detail} ${item.keywords}`.toLowerCase().includes(term))
      : commands;
  }, [commands, query]);

  const executeCommand = (item) => {
    if (!item) return;
    closedByCommandRef.current = true;
    onClose();
    if (item.href.startsWith("mailto:")) {
      window.location.href = item.href;
      return;
    }
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    navigateTo(item.href, onNavigate);
  };

  useEffect(() => {
    if (open) {
      closedByCommandRef.current = false;
      lastFocusedRef.current = document.activeElement;
      setQuery("");
      setActive(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
    if (!closedByCommandRef.current && lastFocusedRef.current && typeof lastFocusedRef.current.focus === "function") {
      lastFocusedRef.current.focus();
    }
    lastFocusedRef.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeys = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        setActive((v) => Math.min(v + 1, Math.max(filtered.length - 1, 0)));
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        setActive((v) => Math.max(v - 1, 0));
        return;
      }
      if (event.key === "Enter") {
        const activeEl = document.activeElement;
        const isInputOrOption =
          activeEl === inputRef.current || resultsRef.current?.contains(activeEl);
        if (!isInputOrOption) return;
        event.preventDefault();
        event.stopPropagation();
        executeCommand(filtered[active]);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'input, button:not([tabindex="-1"]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeys, true);
    return () => window.removeEventListener("keydown", handleKeys, true);
  }, [open, onClose, filtered, active]);

  useEffect(() => {
    if (active >= filtered.length) {
      setActive(Math.max(filtered.length - 1, 0));
    }
  }, [active, filtered.length]);

  useEffect(() => {
    if (!open) return;
    const activeOption = resultsRef.current?.querySelector(".command-result.is-active");
    activeOption?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, filtered.length, open]);

  const activeDescendant = filtered[active] ? `command-option-${active}` : undefined;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="command-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            ref={dialogRef}
            className="command-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-title"
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 id="command-title" className="visually-hidden">
              Navigation command menu
            </h2>
            <div className="command-search">
              <Search size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                id="command-palette-search"
                name="commandSearch"
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls="command-results"
                aria-activedescendant={activeDescendant}
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                placeholder="Jump to section, project, or resume…"
                aria-label="Search commands"
              />
              <button
                type="button"
                className="command-close-btn"
                onClick={onClose}
                aria-label="Esc — close command palette"
              >
                ESC
              </button>
            </div>

            <div
              id="command-results"
              ref={resultsRef}
              className="command-results"
              role="listbox"
              aria-label="Navigation commands"
            >
              {filtered.length ? (
                filtered.map((item, index) => (
                  <button
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={active === index}
                    className={`command-result ${active === index ? "is-active" : ""}`}
                    key={item.label}
                    id={`command-option-${index}`}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => executeCommand(item)}
                  >
                    <span className="command-result-icon" aria-hidden="true">
                      {item.external ? <ExternalLink size={15} /> : <ArrowUpRight size={15} />}
                    </span>
                    <span className="command-result-copy">
                      <strong>{item.label}</strong>
                      <small>{item.detail}</small>
                    </span>
                    {active === index && <CornerDownLeft size={14} className="command-enter" aria-hidden="true" />}
                  </button>
                ))
              ) : (
                <p className="command-empty">No matching destination. Try another search.</p>
              )}
            </div>

            <div className="command-footer">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> Navigate
              </span>
              <span>
                <kbd>↵</kbd> Open
              </span>
              <span>
                <kbd>ESC</kbd> Close
              </span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Header({ currentPath, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);

  const homePrefix = currentPath === "/" ? "" : "/";

  const links = [
    ["About", `${homePrefix}#about`],
    ["Skills", `${homePrefix}#skills`],
    ["Projects", `${homePrefix}#projects`],
    ["GitHub", `${homePrefix}#observatory`],
    ["Journal", `${homePrefix}#astronomy-journal`],
    ["Experience", `${homePrefix}#experience`],
    ["Resume", "/resume"]
  ];

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setOpen(false);
    navigateTo(href, onNavigate);
  };

  useEffect(() => {
    if (!open) return;
    const handleOutsidePointer = (event) => {
      if (!navRef.current?.contains(event.target) && !menuToggleRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <a
          className="brand"
          href={homePrefix ? "/#top" : "#top"}
          onClick={(e) => handleLinkClick(e, homePrefix ? "/#top" : "#top")}
          aria-label="Hiten Ghoghari — Event Horizon home"
        >
          <span className="brand-mark">
            HG<span>.</span>
          </span>
          <span className="brand-caption">EVENT HORIZON</span>
        </a>

        <nav
          ref={navRef}
          id="primary-navigation"
          className={open ? "nav-links nav-open" : "nav-links"}
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => {
            const isCurrent = href === "/resume" && currentPath === "/resume";
            return (
              <a
                key={label}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                onClick={(e) => handleLinkClick(e, href)}
              >
                {label}
              </a>
            );
          })}
          <button
            type="button"
            className="nav-command"
            onClick={() => {
              setPaletteOpen(true);
              setOpen(false);
            }}
            aria-label="Open command menu (Ctrl+K or Cmd+K)"
          >
            <Search size={13} aria-hidden="true" />
            <span>Search</span>
            <kbd className="nav-command-kbd" aria-hidden="true">
              <Command size={10} strokeWidth={2} />
              <span>K</span>
            </kbd>
          </button>
          <a
            className="nav-contact"
            href={`${homePrefix}#contact`}
            onClick={(e) => handleLinkClick(e, `${homePrefix}#contact`)}
          >
            Contact <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        currentPath={currentPath}
        onNavigate={onNavigate}
      />
    </>
  );
}

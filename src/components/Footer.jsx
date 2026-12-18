import { Github, Linkedin } from "lucide-react";
import { PROFILE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

export default function Footer({ currentPath, onNavigate }) {
  const topHref = currentPath === "/" ? "#top" : "/#top";

  return (
    <footer className="site-footer">
      <a
        className="footer-brand"
        href={topHref}
        onClick={(e) => {
          e.preventDefault();
          navigateTo(topHref, onNavigate);
        }}
        aria-label="Back to top"
      >
        HG<span>.</span>
      </a>
      <span>EVENT HORIZON · PERSONAL UNIVERSE</span>
      <span>
        © {new Date().getFullYear()} {PROFILE.name.toUpperCase()}
      </span>
      <div className="social-links" aria-label="Social links">
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
          <Github size={17} aria-hidden="true" />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
          <Linkedin size={17} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

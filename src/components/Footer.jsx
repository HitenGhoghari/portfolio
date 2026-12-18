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
      >
        HG<span>.</span>
      </a>
      <span>EVENT HORIZON · PERSONAL UNIVERSE</span>
      <span>
        © {new Date().getFullYear()} {PROFILE.name.toUpperCase()}
      </span>
      <a
        href={topHref}
        onClick={(e) => {
          e.preventDefault();
          navigateTo(topHref, onNavigate);
        }}
      >
        BACK TO TOP ↑
      </a>
    </footer>
  );
}

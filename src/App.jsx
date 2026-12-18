import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import SkillsConstellation from "./components/SkillsConstellation.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import GitHubObservatory from "./GitHubObservatory.jsx";
import AstronomySection from "./components/AstronomySection.jsx";
import AstronomyJournal from "./AstronomyJournal.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CosmicScrollField from "./components/CosmicScrollField.jsx";
import Footer from "./components/Footer.jsx";
import CaseStudy from "./CaseStudy.jsx";
import ResumePage from "./ResumePage.jsx";
import { PROJECTS } from "./data/projects.js";
import { normalizePath, navigateTo } from "./utils/navigation.js";

function matchRoute(currentPath) {
  if (currentPath === "/") return { view: "home" };
  if (currentPath === "/resume") return { view: "resume" };
  const projectMatch = currentPath.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) return { view: "case-study", slug: projectMatch[1] };
  return { view: "not-found" };
}

function useRouteMeta(route) {
  useEffect(() => {
    let title = "Hiten Ghoghari — Developer + Data Analyst | EVENT HORIZON";
    let description =
      "Hiten Ghoghari — Developer & Data Analyst. Explore data analytics and software case studies, interactive skills constellation, experience, and resume.";

    if (route.view === "resume") {
      title = "Resume — Hiten Ghoghari | Developer + Data Analyst";
      description =
        "Resume preview and PDF download for Hiten Ghoghari: BCA student, Backend Development Intern (CareerSahi EdTech), Python, Pandas, Statistics, React, and SQL.";
    } else if (route.view === "case-study") {
      const project = PROJECTS.find((p) => p.slug === route.slug);
      if (project) {
        title = `${project.title} — Case Study | Hiten Ghoghari`;
        description = project.shortDescription;
      } else {
        title = "Project Not Found | EVENT HORIZON";
      }
    } else if (route.view === "not-found") {
      title = "Page Not Found | EVENT HORIZON";
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    const normalizedRoute =
      route.view === "home"
        ? "/"
        : route.view === "resume"
          ? "/resume"
          : route.view === "case-study" && route.slug
            ? `/projects/${route.slug}`
            : null;

    if (normalizedRoute) {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        const origin = new URL(canonical.getAttribute("href")).origin;
        const pageUrl = `${origin}${normalizedRoute}`;
        canonical.setAttribute("href", pageUrl);
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute("content", pageUrl);
      }
    }
  }, [route.view, route.slug]);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath());
  const pendingHashRef = useRef("");

  const handleNavigate = useCallback((nextPath, hash = "") => {
    pendingHashRef.current = hash;
    setCurrentPath(nextPath);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      pendingHashRef.current = window.location.hash.replace(/^#/, "");
      setCurrentPath(normalizePath());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const targetHash = pendingHashRef.current;
    if (!targetHash) return;
    pendingHashRef.current = "";
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetHash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [currentPath]);

  const route = matchRoute(currentPath);
  useRouteMeta(route);

  return (
    <>
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      {route.view === "home" && <CosmicScrollField />}

      {route.view === "resume" ? (
        <ResumePage onNavigate={handleNavigate} />
      ) : route.view === "case-study" ? (
        <CaseStudy slug={route.slug} onNavigate={handleNavigate} />
      ) : route.view === "not-found" ? (
        <main id="main-content" className="case-not-found" tabIndex={-1}>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/", handleNavigate);
            }}
          >
            ← Back to portfolio
          </a>
          <h1>That destination isn&apos;t in this universe.</h1>
        </main>
      ) : (
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <About />
          <SkillsConstellation />
          <ProjectsSection onNavigate={handleNavigate} />
          <GitHubObservatory />
          <AstronomySection />
          <AstronomyJournal />
          <ExperienceSection onNavigate={handleNavigate} />
          <ContactSection />
        </main>
      )}

      <Footer currentPath={currentPath} onNavigate={handleNavigate} />
    </>
  );
}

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
    const project =
      route.view === "case-study"
        ? PROJECTS.find((p) => p.slug === route.slug)
        : null;
    const isNotFound =
      route.view === "not-found" || (route.view === "case-study" && !project);

    let title = "Hiten Ghoghari — Data Analyst";
    let description =
      "Hiten Ghoghari — Data Analyst & Developer. Explore data analytics and software projects, experience, skills, and resume.";
    let ogType = "website";
    let imagePath = "/og-home-v1.jpg";

    if (route.view === "resume") {
      title = "Resume — Hiten Ghoghari";
      description =
        "Resume preview and PDF download for Hiten Ghoghari: BCA student, Backend Development Intern (CareerSahi EdTech), Python, Pandas, Statistics, React, and SQL.";
      ogType = "profile";
    } else if (route.view === "case-study") {
      if (project) {
        title = `${project.title} — Case Study | Hiten Ghoghari`;
        description = project.shortDescription;
        ogType = "article";
        if (project.charts?.[0]?.src) imagePath = project.charts[0].src;
      } else {
        title = "Project Not Found";
      }
    } else if (route.view === "not-found") {
      title = "Page Not Found";
    }

    document.title = title;
    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta(
      'meta[name="robots"]',
      "content",
      isNotFound ? "noindex, follow" : "index, follow, max-image-preview:large"
    );
    setMeta('meta[property="og:type"]', "content", ogType);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    const normalizedRoute =
      route.view === "home"
        ? "/"
        : route.view === "resume"
          ? "/resume"
          : project
            ? `/projects/${project.slug}`
            : null;

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const origin = new URL(canonical.getAttribute("href")).origin;
      setMeta('meta[property="og:image"]', "content", `${origin}${imagePath}`);
      setMeta('meta[name="twitter:image"]', "content", `${origin}${imagePath}`);
      if (normalizedRoute) {
        const pageUrl = `${origin}${normalizedRoute}`;
        canonical.setAttribute("href", pageUrl);
        setMeta('meta[property="og:url"]', "content", pageUrl);
        setMeta('meta[name="twitter:url"]', "content", pageUrl);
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

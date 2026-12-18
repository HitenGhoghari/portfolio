import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ObservatoryNavigation from "./components/ObservatoryNavigation.jsx";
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
import { normalizePath } from "./utils/navigation.js";

function useRouteMeta(currentPath) {
  useEffect(() => {
    let title = "Hiten Ghoghari — Developer + Data Analyst | EVENT HORIZON";
    let description =
      "Hiten Ghoghari — Developer & Data Analyst. Explore data analytics and software case studies, interactive skills constellation, experience, and resume.";

    if (currentPath === "/resume") {
      title = "Resume — Hiten Ghoghari | Developer + Data Analyst";
      description =
        "Resume preview and PDF download for Hiten Ghoghari: BCA student, Backend Development Intern (CareerSahi EdTech), Python, Pandas, Statistics, React, and SQL.";
    } else if (currentPath.startsWith("/projects/")) {
      const slug = currentPath.split("/")[2];
      const project = PROJECTS.find((p) => p.slug === slug);
      if (project) {
        title = `${project.title} — Case Study | Hiten Ghoghari`;
        description = project.shortDescription;
      } else {
        title = "Project Not Found | EVENT HORIZON";
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", description);
  }, [currentPath]);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath());
  const [roleLens, setRoleLens] = useState("all");

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useRouteMeta(currentPath);

  const isResume = currentPath === "/resume";
  const isCaseStudy = currentPath.startsWith("/projects/");
  const slug = isCaseStudy ? currentPath.split("/")[2] : "";

  return (
    <>
      <Header currentPath={currentPath} onNavigate={setCurrentPath} />
      {!isResume && !isCaseStudy && <CosmicScrollField />}

      {isResume ? (
        <ResumePage onNavigate={setCurrentPath} />
      ) : isCaseStudy ? (
        <CaseStudy slug={slug} onNavigate={setCurrentPath} />
      ) : (
        <main id="main-content" tabIndex={-1}>
          <Hero onNavigate={setCurrentPath} />
          <ObservatoryNavigation onNavigate={setCurrentPath} />
          <About />
          <SkillsConstellation roleLens={roleLens} onChangeRoleLens={setRoleLens} />
          <ProjectsSection onNavigate={setCurrentPath} roleLens={roleLens} onChangeRoleLens={setRoleLens} />
          <GitHubObservatory />
          <AstronomySection />
          <AstronomyJournal />
          <ExperienceSection onNavigate={setCurrentPath} />
          <ContactSection />
        </main>
      )}

      <Footer currentPath={currentPath} onNavigate={setCurrentPath} />
    </>
  );
}

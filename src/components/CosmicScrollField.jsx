import { useEffect } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export default function CosmicScrollField() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const haloY = useTransform(scrollYProgress, [0, 1], ["8vh", "-14vh"]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.14, 0.85, 1], [0.09, 0.16, 0.12, 0.06]);

  useEffect(() => {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll(
      "main#main-content > section:not(.hero), main#main-content > .observatory-nav-section"
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gravity-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 }
    );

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
          style={{ y: haloY, opacity: haloOpacity }}
        />
      )}
      <div className="cosmic-progress-track">
        <motion.span
          className="cosmic-progress-fill"
          style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
        />
      </div>
      <span className="cosmic-progress-caption">DEPTH</span>
    </div>
  );
}

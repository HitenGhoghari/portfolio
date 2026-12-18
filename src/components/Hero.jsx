import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolio.js";
import { navigateTo } from "../utils/navigation.js";

function StarFieldCanvas({ paused }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isSmallScreen = window.innerWidth < 768;
    const starCount = isSmallScreen ? 36 : 72;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;

    const stars = Array.from({ length: starCount }, (_, i) => ({
      rx: ((i * 37.7 + 13) % 100) / 100,
      ry: ((i * 61.3 + 7) % 100) / 100,
      r: i % 7 === 0 ? 1.55 : i % 3 === 0 ? 1.1 : 0.75,
      baseAlpha: 0.22 + (i % 5) * 0.11,
      speed: 0.0005 + (i % 4) * 0.00028,
      phase: i * 0.9,
      tone: i % 6 === 0 ? "217,183,122" : i % 4 === 0 ? "154,139,197" : "244,241,234"
    }));

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const driftX = paused ? 0 : Math.sin(timeMs * 0.00008 + s.phase) * 4;
        const twinkle = paused ? 1 : 0.65 + 0.35 * Math.sin(timeMs * s.speed + s.phase);
        const x = s.rx * width + driftX;
        const y = s.ry * height;
        ctx.fillStyle = `rgba(${s.tone}, ${(s.baseAlpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    drawFrame(0);

    if (paused) {
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    if (observer) observer.observe(canvas);

    let lastDraw = 0;
    const tick = (now) => {
      if (inView && !document.hidden && now - lastDraw >= 32) {
        lastDraw = now;
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const handleResize = () => {
      resize();
      drawFrame(performance.now());
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="star-canvas" aria-hidden="true" />;
}

export default function Hero({ onNavigate }) {
  const systemReduceMotion = useReducedMotion();
  const [calmMode, setCalmMode] = useState(false);
  const [canHoverPointer, setCanHoverPointer] = useState(false);
  const effectiveReduced = Boolean(systemReduceMotion || calmMode);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 22 });

  const glowX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const glowY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const ringX = useTransform(smoothX, [-1, 1], [7, -7]);
  const ringY = useTransform(smoothY, [-1, 1], [5, -5]);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHoverPointer(mq.matches);
    const onChange = (e) => setCanHoverPointer(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const handlePointerMove = (event) => {
    if (effectiveReduced || !canHoverPointer) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleNav = (event, href) => {
    event.preventDefault();
    navigateTo(href, onNavigate);
  };

  return (
    <section
      className={`hero ${effectiveReduced ? "is-calm-motion" : ""}`}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <StarFieldCanvas paused={effectiveReduced} />
      <div className="cosmic-depth" aria-hidden="true" />

      <div className="hero-cosmos" aria-hidden="true">
        <picture>
          <source srcSet="/images/gargantua-inspired.jpg" type="image/jpeg" />
          <img
            src="/images/gargantua-inspired.png"
            alt=""
            width="1536"
            height="1024"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <motion.span
          className="lensing-glow"
          style={effectiveReduced || !canHoverPointer ? undefined : { x: glowX, y: glowY }}
        />
        <motion.span
          className="photon-ring"
          style={effectiveReduced || !canHoverPointer ? undefined : { x: ringX, y: ringY }}
        />
      </div>

      <div className="hero-scene-meta" aria-hidden="true">
        <span>OBSERVATORY · 001</span>
        <i />
        <span>GRAVITATIONAL LENSING</span>
      </div>

      <motion.div
        className="hero-content"
        initial={effectiveReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          <span>OPEN TO ANALYTICS &amp; DEVELOPMENT ROLES</span>
          <span className="eyebrow-line" aria-hidden="true" />
        </div>

        <p className="hero-pretitle">PERSONAL UNIVERSE · EVENT HORIZON</p>
        <h1>
          Hiten
          <br />
          <em>Ghoghari.</em>
        </h1>

        <div className="hero-bottom">
          <div className="hero-identity-copy">
            <p className="hero-role">
              Developer <span>|</span> Data Analyst
            </p>
            <p className="hero-description">
              BCA student building software interfaces and turning messy datasets into clear, statistically grounded direction.
            </p>
          </div>

          <div className="hero-actions" role="group" aria-label="Primary actions">
            <a
              className="button button-primary"
              href="#projects"
              onClick={(e) => handleNav(e, "#projects")}
            >
              Explore my work <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="hero-secondary-actions">
              <a className="text-link" href="/resume" onClick={(e) => handleNav(e, "/resume")}>
                <FileText size={14} aria-hidden="true" /> View resume
              </a>
              <a className="text-link" href="#contact" onClick={(e) => handleNav(e, "#contact")}>
                <Mail size={14} aria-hidden="true" /> Contact me
              </a>
              <a className="text-link" href="#about" onClick={(e) => handleNav(e, "#about")}>
                <ArrowDown size={14} aria-hidden="true" /> Story
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="hero-bottom-bar">
        <div className="hero-coordinate">
          <span>{PROFILE.coordinates.lat}</span>
          <span>{PROFILE.coordinates.lon}</span>
          <span className="coordinate-divider" aria-hidden="true" />
          <span>SURAT, INDIA</span>
        </div>

        {!systemReduceMotion && (
          <button
            type="button"
            className="hero-motion-toggle"
            onClick={() => setCalmMode((v) => !v)}
            aria-pressed={calmMode}
            title={calmMode ? "Resume subtle cosmic motion" : "Skip or calm cosmic motion"}
          >
            <Sparkles size={12} aria-hidden="true" />
            {calmMode ? "Motion paused" : "Skip / calm motion"}
          </button>
        )}

        <div className="hero-side-note" aria-hidden="true">
          SCROLL TO EXPLORE <span />
        </div>
      </div>
    </section>
  );
}

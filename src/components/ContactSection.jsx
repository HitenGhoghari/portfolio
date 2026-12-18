import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio.js";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-stars" aria-hidden="true" />
      <div className="section-label">
        <i aria-hidden="true" />
        08 · OPEN CHANNEL
      </div>
      <p className="contact-kicker">INTERNSHIPS · DATA ANALYTICS · SOFTWARE DEVELOPMENT</p>
      <h2>
        Let&apos;s make
        <br />
        <em>something matter.</em>
      </h2>
      <p className="contact-note">
        No middleman forms—reach out directly by email or connect on GitHub and LinkedIn.
      </p>

      <div className="contact-actions">
        <a className="button button-primary" href={`mailto:${PROFILE.email}`}>
          <Mail size={16} aria-hidden="true" />
          Email {PROFILE.email}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          type="button"
          className={`button button-secondary ${copied ? "is-copied" : ""}`}
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? "Email copied to clipboard" : "Copy email address"}
        </button>
      </div>

      <div className="contact-meta">
        <a href={`mailto:${PROFILE.email}`}>
          <Mail size={16} aria-hidden="true" /> {PROFILE.email}
        </a>
        <span className="contact-location">{PROFILE.location}</span>
        <div className="social-links">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Github size={18} aria-hidden="true" />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

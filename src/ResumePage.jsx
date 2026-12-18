import { useState } from "react";
import { ArrowUpRight, Box, Download, FileText } from "lucide-react";
import { PROFILE } from "./data/portfolio.js";
import ResumeSpatial5D from "./components/ResumeSpatial5D.jsx";

export default function ResumePage({ onNavigate }) {
  const [viewMode, setViewMode] = useState("pdf");

  return (
    <main id="main-content" className="resume-page" tabIndex={-1}>
      <section className="resume-hero">
        <h1>
          Hiten <em>Ghoghari.</em>
        </h1>
        <p className="resume-summary">{PROFILE.summary}</p>
        <div className="resume-actions">
          <a className="button button-primary" href={PROFILE.resumePdf} download={PROFILE.resumeFilename}>
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
          <a className="button button-secondary" href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
            <FileText size={15} aria-hidden="true" /> Open PDF in new tab <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="resume-workspace" aria-label="Resume document and 5D summary">
        <div className="resume-view-bar">
          <div className="resume-view-tabs" role="tablist" aria-label="Choose resume view">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "pdf"}
              className={`resume-view-tab ${viewMode === "pdf" ? "is-active" : ""}`}
              onClick={() => setViewMode("pdf")}
            >
              <FileText size={14} aria-hidden="true" /> PDF Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "summary"}
              className={`resume-view-tab ${viewMode === "summary" ? "is-active" : ""}`}
              onClick={() => setViewMode("summary")}
            >
              <Box size={14} aria-hidden="true" /> 5D Spatial Summary
            </button>
          </div>
          <span className="resume-doc-label">HITEN-GHOGHARI-RESUME.PDF</span>
        </div>

        {viewMode === "pdf" ? (
          <div className="resume-pdf-panel">
            <div className="resume-viewer">
              <iframe title="Hiten Ghoghari resume PDF" src={`${PROFILE.resumePdf}#view=FitH`} />
            </div>
            <p className="resume-fallback">
              If the embedded PDF preview does not load in your browser,{" "}
              <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                open the PDF directly
              </a>{" "}
              or switch to <strong>5D Spatial Summary</strong> above.
            </p>
          </div>
        ) : (
          <ResumeSpatial5D onNavigate={onNavigate} />
        )}
      </section>
    </main>
  );
}

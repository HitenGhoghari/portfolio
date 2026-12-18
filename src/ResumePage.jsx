import { lazy, Suspense, useRef, useState } from "react";
import { ArrowUpRight, Download, FileText, Sparkles } from "lucide-react";
import { PROFILE } from "./data/portfolio.js";
import ResumeSpatial5D from "./components/ResumeSpatial5D.jsx";

const ResumePdfViewer = lazy(() => import("./components/ResumePdfViewer.jsx"));

export default function ResumePage({ onNavigate }) {
  const [viewMode, setViewMode] = useState("pdf");
  const pdfTabRef = useRef(null);
  const visualTabRef = useRef(null);

  const handleTabKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      if (viewMode === "pdf") {
        setViewMode("visual");
        visualTabRef.current?.focus();
      } else {
        setViewMode("pdf");
        pdfTabRef.current?.focus();
      }
    }
  };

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

      <section className="resume-workspace" aria-label="Resume document and visual view">
        <div className="resume-view-bar">
          <div className="resume-view-tabs" role="tablist" aria-label="Choose resume view">
            <button
              ref={pdfTabRef}
              id="resume-tab-pdf"
              type="button"
              role="tab"
              aria-selected={viewMode === "pdf"}
              aria-controls="resume-panel-pdf"
              tabIndex={viewMode === "pdf" ? 0 : -1}
              className={`resume-view-tab ${viewMode === "pdf" ? "is-active" : ""}`}
              onClick={() => setViewMode("pdf")}
              onKeyDown={handleTabKeyDown}
            >
              <FileText size={14} aria-hidden="true" /> PDF Preview
            </button>
            <button
              ref={visualTabRef}
              id="resume-tab-visual"
              type="button"
              role="tab"
              aria-selected={viewMode === "visual"}
              aria-controls="resume-panel-visual"
              tabIndex={viewMode === "visual" ? 0 : -1}
              className={`resume-view-tab ${viewMode === "visual" ? "is-active" : ""}`}
              onClick={() => setViewMode("visual")}
              onKeyDown={handleTabKeyDown}
            >
              <Sparkles size={14} aria-hidden="true" /> Visual
            </button>
          </div>
          <span className="resume-doc-label">HITEN-GHOGHARI-RESUME.PDF</span>
        </div>

        {viewMode === "pdf" ? (
          <div
            id="resume-panel-pdf"
            role="tabpanel"
            aria-labelledby="resume-tab-pdf"
            className="resume-pdf-panel"
          >
            <Suspense
              fallback={
                <div className="resume-viewer resume-pdf-stage">
                  <div className="resume-pdf-loading" role="status">
                    <div className="loading-orbit" aria-hidden="true" />
                    <span>Loading resume PDF viewer…</span>
                  </div>
                </div>
              }
            >
              <ResumePdfViewer src={PROFILE.resumePdf} title="Hiten Ghoghari resume PDF" />
            </Suspense>
            <p className="resume-fallback">
              Prefer the raw file or switching views?{" "}
              <a href={PROFILE.resumePdf} target="_blank" rel="noopener noreferrer">
                Open the PDF directly
              </a>{" "}
              or switch to <strong>Visual</strong> above.
            </p>
          </div>
        ) : (
          <div
            id="resume-panel-visual"
            role="tabpanel"
            aria-labelledby="resume-tab-visual"
          >
            <ResumeSpatial5D onNavigate={onNavigate} />
          </div>
        )}
      </section>
    </main>
  );
}

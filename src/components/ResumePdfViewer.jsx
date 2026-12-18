import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Maximize2, ZoomIn, ZoomOut } from "lucide-react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.25;

export default function ResumePdfViewer({ src, title }) {
  const stageRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [status, setStatus] = useState("loading");
  const [errorMsg, setErrorMsg] = useState("");

  const pageNumbers = useMemo(
    () => Array.from({ length: numPages }, (_, index) => index + 1),
    [numPages]
  );

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return undefined;

    const measure = () => {
      const style = window.getComputedStyle(node);
      const padX =
        (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
      const innerWidth = Math.max(240, Math.floor(node.clientWidth - padX));
      setContainerWidth((prev) => (Math.abs(prev - innerWidth) > 1 ? innerWidth : prev));
    };

    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let activeTask = null;
    let loadedDoc = null;

    setStatus("loading");
    setErrorMsg("");

    async function loadPdf() {
      try {
        const [pdfjsLib, workerModule] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);

        if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;
        }

        activeTask = pdfjsLib.getDocument({ url: src });
        loadedDoc = await activeTask.promise;
        if (cancelled) {
          loadedDoc.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
        setStatus("ready");
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setErrorMsg(err?.message || "Unable to render embedded PDF preview.");
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      activeTask?.destroy?.();
      loadedDoc?.destroy?.();
    };
  }, [src]);

  useEffect(() => {
    if (!pdfDoc || numPages <= 0 || containerWidth <= 0) return undefined;

    let cancelled = false;
    const renderTasks = [];

    async function renderAllPages() {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const fitWidth = Math.min(containerWidth, 900);

      for (let pageNumber = 1; pageNumber <= numPages; pageNumber += 1) {
        if (cancelled) return;
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = Math.floor(fitWidth * zoom);
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = stageRef.current?.querySelector(
          `canvas[data-page-number="${pageNumber}"]`
        );
        if (!canvas) continue;

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) continue;

        const pixelWidth = Math.floor(viewport.width * dpr);
        const pixelHeight = Math.floor(viewport.height * dpr);

        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, viewport.width, viewport.height);

        const task = page.render({
          canvasContext: context,
          viewport,
        });
        renderTasks.push(task);

        try {
          await task.promise;
        } catch (err) {
          if (err?.name !== "RenderingCancelledException" && !cancelled) {
            setStatus("error");
            setErrorMsg(err?.message || "Failed to draw PDF page.");
          }
        }
      }
    }

    renderAllPages();

    return () => {
      cancelled = true;
      renderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // Ignore cancellation cleanup errors.
        }
      });
    };
  }, [pdfDoc, numPages, containerWidth, zoom]);

  const zoomPercent = Math.round(zoom * 100);

  if (status === "error") {
    return (
      <div className="resume-viewer-shell">
        <div className="observatory-inline-error" role="status">
          <span>
            <AlertCircle size={15} aria-hidden="true" />
            Using browser fallback preview ({errorMsg}).
          </span>
        </div>
        <div className="resume-viewer resume-viewer-iframe-fallback">
          <iframe title={title} src={`${src}#navpanes=0&view=Fit`} />
        </div>
      </div>
    );
  }

  return (
    <div className="resume-viewer-shell">
      <div className="resume-pdf-toolbar" role="toolbar" aria-label="PDF preview controls">
        <span className="resume-pdf-meta">
          {numPages > 0
            ? `${numPages} ${numPages === 1 ? "PAGE" : "PAGES"} · FIT WIDTH`
            : "LOADING PDF"}
        </span>

        <div className="resume-pdf-zoom-controls">
          <button
            type="button"
            className="resume-pdf-btn"
            aria-label="Zoom out PDF"
            disabled={zoom <= MIN_ZOOM}
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
          >
            <ZoomOut size={15} aria-hidden="true" />
          </button>

          <span className="resume-pdf-zoom-value" aria-live="polite">
            {zoom === 1 ? "Fit" : `${zoomPercent}%`}
          </span>

          <button
            type="button"
            className="resume-pdf-btn"
            aria-label="Zoom in PDF"
            disabled={zoom >= MAX_ZOOM}
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
          >
            <ZoomIn size={15} aria-hidden="true" />
          </button>

          {zoom !== 1 && (
            <button
              type="button"
              className="resume-pdf-btn resume-pdf-reset"
              aria-label="Reset PDF zoom to fit width"
              onClick={() => setZoom(1)}
            >
              <Maximize2 size={14} aria-hidden="true" />
              <span>Fit</span>
            </button>
          )}
        </div>
      </div>

      <div
        ref={stageRef}
        className={`resume-viewer resume-pdf-stage ${zoom > 1 ? "is-zoomed" : ""}`}
      >
        {status === "loading" && (
          <div className="resume-pdf-loading" role="status">
            <div className="loading-orbit" aria-hidden="true" />
            <span>Rendering resume PDF at full width…</span>
          </div>
        )}

        {pageNumbers.map((pageNumber) => (
          <div key={pageNumber} className="resume-pdf-page">
            <canvas
              data-page-number={pageNumber}
              aria-label={`${title} — Page ${pageNumber}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

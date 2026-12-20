"use client";

import { useEffect, useRef, useState } from "react";
import {
  Download,
  ExternalLink,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface PdfModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  pdfUrl: string;
  downloadName?: string;
}

export default function PdfModal({
  open,
  onClose,
  title,
  subtitle,
  pdfUrl,
  downloadName,
}: PdfModalProps) {
  const pagesRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [numPages, setNumPages] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setZoom(1);
  }, [open, pdfUrl]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const renderPdf = async () => {
      setLoading(true);
      setError(null);

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjs.getDocument({ url: pdfUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdf.numPages);

        const container = pagesRef.current;
        if (!container) return;
        container.innerHTML = "";

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const containerW = Math.max(280, container.clientWidth - 24);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = Math.min(1.5, containerW / baseViewport.width) * zoom;
          const viewport = page.getViewport({ scale: fitScale });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          canvas.className =
            "mx-auto block border-2 border-ink bg-white shadow-[4px_4px_0_#141a24]";

          const ctx = canvas.getContext("2d");
          if (!ctx) continue;

          await page.render({
            canvasContext: ctx,
            canvas,
            viewport,
            transform: [dpr, 0, 0, dpr, 0, 0],
          }).promise;

          if (cancelled) return;
          container.appendChild(canvas);
        }

        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error("PDF render error:", err);
          setError("Could not render PDF inline. Use Open Tab or Download.");
          setLoading(false);
        }
      }
    };

    renderPdf();
    return () => {
      cancelled = true;
    };
  }, [open, pdfUrl, zoom]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="px-frame px-corners max-w-4xl w-full"
        style={{ "--bw": "3px" } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-corners bg-paper p-4 sm:p-5">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-3 mb-3">
            <div className="min-w-0">
              <h3 className="font-pixel text-[28px] sm:text-[34px] text-ink leading-none truncate">
                {title}
              </h3>
              {subtitle && (
                <p className="text-[13px] text-ink-soft mt-1 truncate">
                  {subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {numPages > 0 && (
                <span className="hidden sm:inline-block px-2.5 py-1 border-2 border-ink bg-paper-2 font-pixel text-[17px] leading-none text-ink">
                  {numPages} {numPages === 1 ? "page" : "pages"}
                </span>
              )}

              {/* Zoom Controls */}
              <div className="flex items-center border-2 border-ink bg-paper-2">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
                  className="p-1.5 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="px-2 font-pixel text-[17px] leading-none text-ink cursor-pointer"
                  title="Reset zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
                  className="p-1.5 text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-frame px-corners-2 inline-block"
                style={{ "--bw": "2px" } as React.CSSProperties}
              >
                <span className="px-corners-2 flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[18px] leading-none bg-paper-2 text-ink hover:bg-ink hover:text-paper transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">open tab</span>
                </span>
              </a>

              <a
                href={pdfUrl}
                download={downloadName ?? true}
                className="px-frame px-corners-2 inline-block"
                style={{ "--bw": "2px" } as React.CSSProperties}
              >
                <span className="px-corners-2 flex items-center gap-1.5 px-3 py-1.5 font-pixel text-[18px] leading-none bg-grass text-paper">
                  <Download className="w-3.5 h-3.5" />
                  <span>download</span>
                </span>
              </a>

              <button
                type="button"
                aria-label="Close document"
                onClick={onClose}
                className="flex size-9 items-center justify-center bg-ink text-paper cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Scrollable Canvas Sheet Area */}
          <div
            data-lenis-prevent
            className="relative h-[74vh] overflow-auto border-2 border-ink bg-paper-2 p-3 sm:p-5"
          >
            {loading && (
              <div className="flex items-center justify-center gap-2 py-12 font-pixel text-[22px] text-ink">
                <Loader2 className="w-5 h-5 animate-spin text-grass" />
                <span>rendering document...</span>
              </div>
            )}

            {error && (
              <div className="py-12 text-center">
                <p className="font-pixel text-[22px] text-ink">{error}</p>
              </div>
            )}

            <div ref={pagesRef} className="space-y-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

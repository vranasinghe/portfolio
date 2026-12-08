"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentLoadingTask, RenderTask } from "pdfjs-dist";
import styles from "./LetterComposer.module.css";

export default function LetterPdfPreview({ blob }: { blob: Blob }) {
  const container = useRef<HTMLDivElement>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let task: PDFDocumentLoadingTask | undefined;
    const renders: RenderTask[] = [];
    const host = container.current;
    setLoading(true); setError("");
    async function render() {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/api/admin/letters/worker";
        if (cancelled || !host) return;
        task = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false });
        const pdf = await task.promise;
        if (cancelled) return;
        host.replaceChildren();
        for (let index = 1; index <= pdf.numPages; index++) {
          if (cancelled) return;
          const page = await pdf.getPage(index);
          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width; canvas.height = viewport.height;
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `Letter page ${index} of ${pdf.numPages}. Use Open PDF for selectable text.`);
          host.appendChild(canvas);
          const rendered = page.render({ canvas, viewport });
          renders.push(rendered); await rendered.promise;
          if (index === 1 && !cancelled) setLoading(false);
          page.cleanup();
        }
      } catch (reason) {
        if (!cancelled) { setError("The preview could not be displayed. Use Open PDF or Download PDF to view your letter."); setLoading(false); }
      }
    }
    void render();
    return () => { cancelled = true; renders.forEach(rendered => rendered.cancel()); void task?.destroy(); };
  }, [blob]);

  return <div className={styles.renderedPdf} aria-busy={loading}>
    {loading && <p role="status" className={styles.renderStatus}>Rendering letter pages…</p>}
    {error && <p role="alert" className={styles.renderStatus}>{error}</p>}
    <div ref={container} />
  </div>;
}

"use client";

import { useRef, useState } from "react";

const MAX_BYTES = 25 * 1024 * 1024;
const MAX_PAGES = 30;
const RENDER_SCALE = 2;

function canvasToBlob(canvas, format) {
  const type = format === "jpeg" ? "image/jpeg" : "image/png";
  const quality = format === "jpeg" ? 0.92 : undefined;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Could not create image from PDF page."));
          return;
        }
        resolve(blob);
      },
      type,
      quality,
    );
  });
}

export function PdfToImageConverter() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState("png");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [pages, setPages] = useState([]);

  function resetResults() {
    pages.forEach((page) => URL.revokeObjectURL(page.url));
    setPages([]);
  }

  function onFileChange(next) {
    resetResults();
    setError(null);
    setStatus("idle");

    if (!next) {
      setFile(null);
      return;
    }

    const isPdf =
      next.name.toLowerCase().endsWith(".pdf") || next.type === "application/pdf";

    if (!isPdf) {
      setFile(null);
      setError("Please upload a .pdf file.");
      setStatus("error");
      return;
    }

    if (next.size > MAX_BYTES) {
      setFile(null);
      setError("File is too large. Maximum size is 25 MB.");
      setStatus("error");
      return;
    }

    setFile(next);
  }

  async function convert() {
    if (!file) {
      setError("Choose a PDF file first.");
      setStatus("error");
      return;
    }

    resetResults();
    setError(null);
    setStatus("converting");

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const data = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;
      const pageCount = Math.min(pdf.numPages, MAX_PAGES);
      const baseName = file.name.replace(/\.pdf$/i, "") || "page";
      const extension = format === "jpeg" ? "jpg" : "png";
      const nextPages = [];

      for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: RENDER_SCALE });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas is not available in this browser.");
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: context,
          viewport,
          canvas,
        }).promise;

        const blob = await canvasToBlob(canvas, format);
        const url = URL.createObjectURL(blob);

        nextPages.push({
          pageNumber,
          url,
          name: `${baseName}-page-${pageNumber}.${extension}`,
        });
      }

      setPages(nextPages);
      setStatus("ready");

      if (pdf.numPages > MAX_PAGES) {
        setError(
          `Only the first ${MAX_PAGES} pages were converted (PDF has ${pdf.numPages}).`,
        );
      }
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Could not convert this PDF. Try another file.",
      );
    }
  }

  return (
    <div className="converter">
      <div
        className={`dropzone ${file ? "has-file" : ""}`}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const dropped = event.dataTransfer.files?.[0] ?? null;
          onFileChange(dropped);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />

        <p className="dropzone-label">Upload a PDF file</p>
        <p className="dropzone-hint">
          Each page becomes an image — up to {MAX_PAGES} pages, 25 MB max.
        </p>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => inputRef.current?.click()}
        >
          Choose file
        </button>

        {file ? (
          <p className="file-name" title={file.name}>
            {file.name}
          </p>
        ) : null}
      </div>

      <div className="format-row">
        <span className="format-label">Output format</span>
        <div className="format-options" role="group" aria-label="Output format">
          <button
            type="button"
            className={`format-chip ${format === "png" ? "active" : ""}`}
            onClick={() => {
              setFormat("png");
              resetResults();
              setStatus(file ? "idle" : status);
            }}
          >
            PNG
          </button>
          <button
            type="button"
            className={`format-chip ${format === "jpeg" ? "active" : ""}`}
            onClick={() => {
              setFormat("jpeg");
              resetResults();
              setStatus(file ? "idle" : status);
            }}
          >
            JPEG
          </button>
        </div>
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={convert}
          disabled={!file || status === "converting"}
        >
          {status === "converting"
            ? "Converting…"
            : `Convert to ${format === "jpeg" ? "JPEG" : "PNG"}`}
        </button>
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {status === "ready" && pages.length > 0 ? (
        <p className="success-message">
          Ready — {pages.length} image{pages.length === 1 ? "" : "s"} available
          to download.
        </p>
      ) : null}

      {pages.length > 0 ? (
        <div className="image-results">
          {pages.map((page) => (
            <article key={page.pageNumber} className="image-result">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.url} alt={`Page ${page.pageNumber}`} />
              <div className="image-result-meta">
                <span>Page {page.pageNumber}</span>
                <a className="btn btn-download" href={page.url} download={page.name}>
                  Download
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}

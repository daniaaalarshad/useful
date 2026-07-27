"use client";

import { useRef, useState } from "react";

export function DocxToPdfConverter() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("document.pdf");

  function resetDownload() {
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
  }

  function onFileChange(next) {
    resetDownload();
    setError(null);
    setStatus("idle");

    if (!next) {
      setFile(null);
      return;
    }

    if (!next.name.toLowerCase().endsWith(".docx")) {
      setFile(null);
      setError("Please upload a .docx file.");
      setStatus("error");
      return;
    }

    setFile(next);
  }

  async function convert() {
    if (!file) {
      setError("Choose a .docx file first.");
      setStatus("error");
      return;
    }

    resetDownload();
    setError(null);
    setStatus("converting");

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch("/api/convert/docx-to-pdf", {
        method: "POST",
        body,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Conversion failed. Try again.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const baseName = file.name.replace(/\.docx$/i, "") || "document";

      setDownloadUrl(url);
      setDownloadName(`${baseName}.pdf`);
      setStatus("ready");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Conversion failed.");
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
          accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />

        <p className="dropzone-label">Upload a .docx file</p>
        <p className="dropzone-hint">
          Drag and drop here, or choose a file from your computer.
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

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={convert}
          disabled={!file || status === "converting"}
        >
          {status === "converting" ? "Converting…" : "Convert to PDF"}
        </button>

        {status === "ready" && downloadUrl ? (
          <a className="btn btn-download" href={downloadUrl} download={downloadName}>
            Download PDF
          </a>
        ) : null}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {status === "ready" ? (
        <p className="success-message">Ready — your PDF is available to download.</p>
      ) : null}
    </div>
  );
}

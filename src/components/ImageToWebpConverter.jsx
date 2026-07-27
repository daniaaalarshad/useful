"use client";

import { useRef, useState } from "react";

const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png"];
const MAX_BYTES = 20 * 1024 * 1024;

function isSupportedImage(name) {
  const lower = name.toLowerCase();
  return ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this image."));
    };

    image.src = url;
  });
}

function canvasToWebpBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    if (
      typeof canvas.toBlob !== "function" ||
      !HTMLCanvasElement.prototype.toDataURL.call(
        document.createElement("canvas"),
        "image/webp",
      ).startsWith("data:image/webp")
    ) {
      reject(new Error("This browser does not support WebP encoding."));
      return;
    }

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Could not create a WebP image."));
          return;
        }
        resolve(blob);
      },
      "image/webp",
      quality,
    );
  });
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ImageToWebpConverter() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [quality, setQuality] = useState(0.8);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("image.webp");
  const [resultSize, setResultSize] = useState(null);

  function resetDownload() {
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
    setResultSize(null);
  }

  function onFileChange(next) {
    resetDownload();
    setError(null);
    setStatus("idle");

    if (!next) {
      setFile(null);
      return;
    }

    if (!isSupportedImage(next.name)) {
      setFile(null);
      setError("Please upload a .jpg, .jpeg, or .png file.");
      setStatus("error");
      return;
    }

    if (next.size > MAX_BYTES) {
      setFile(null);
      setError("File is too large. Maximum size is 20 MB.");
      setStatus("error");
      return;
    }

    setFile(next);
  }

  async function convert() {
    if (!file) {
      setError("Choose a JPEG or PNG file first.");
      setStatus("error");
      return;
    }

    resetDownload();
    setError(null);
    setStatus("converting");

    try {
      const image = await loadImage(file);
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth || image.width;
      canvas.height = image.naturalHeight || image.height;

      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("Canvas is not available in this browser.");
      }

      context.drawImage(image, 0, 0);

      const blob = await canvasToWebpBlob(canvas, quality);
      const url = URL.createObjectURL(blob);
      const baseName = file.name.replace(/\.(jpe?g|png)$/i, "") || "image";

      setDownloadUrl(url);
      setDownloadName(`${baseName}.webp`);
      setResultSize(blob.size);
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
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />

        <p className="dropzone-label">Upload a JPEG or PNG</p>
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
            {file.name} · {formatBytes(file.size)}
          </p>
        ) : null}
      </div>

      <label className="quality-row">
        <span className="format-label">
          Quality <strong>{Math.round(quality * 100)}%</strong>
        </span>
        <input
          className="quality-slider"
          type="range"
          min="0.5"
          max="1"
          step="0.05"
          value={quality}
          onChange={(event) => {
            setQuality(Number(event.target.value));
            resetDownload();
            setStatus(file ? "idle" : status);
          }}
        />
      </label>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={convert}
          disabled={!file || status === "converting"}
        >
          {status === "converting" ? "Converting…" : "Convert to WebP"}
        </button>

        {status === "ready" && downloadUrl ? (
          <a className="btn btn-download" href={downloadUrl} download={downloadName}>
            Download WebP
          </a>
        ) : null}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {status === "ready" && resultSize != null && file ? (
        <p className="success-message">
          Ready — {formatBytes(file.size)} → {formatBytes(resultSize)}.
        </p>
      ) : null}
    </div>
  );
}

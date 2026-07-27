"use client";

import { useRef, useState } from "react";

const VIDEO_EXTENSIONS = [
  ".mp4",
  ".webm",
  ".mov",
  ".mkv",
  ".avi",
  ".m4v",
  ".mpeg",
  ".mpg",
];

function isSupportedVideo(name) {
  const lower = name.toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function VideoToAudioConverter() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState("mp3");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("audio.mp3");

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

    if (!isSupportedVideo(next.name) && !next.type.startsWith("video/")) {
      setFile(null);
      setError("Please upload a video file (MP4, WebM, MOV, MKV, or AVI).");
      setStatus("error");
      return;
    }

    setFile(next);
  }

  async function convert() {
    if (!file) {
      setError("Choose a video file first.");
      setStatus("error");
      return;
    }

    resetDownload();
    setError(null);
    setStatus("converting");

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("format", format);

      const response = await fetch("/api/convert/video-to-audio", {
        method: "POST",
        body,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Conversion failed. Try again.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const baseName = file.name.replace(/\.[^.]+$/, "") || "audio";

      setDownloadUrl(url);
      setDownloadName(`${baseName}.${format}`);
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
          accept="video/*,.mp4,.webm,.mov,.mkv,.avi,.m4v"
          className="sr-only"
          onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
        />

        <p className="dropzone-label">Upload a video file</p>
        <p className="dropzone-hint">
          MP4, WebM, MOV, MKV, or AVI — up to 100 MB.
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
            className={`format-chip ${format === "mp3" ? "active" : ""}`}
            onClick={() => {
              setFormat("mp3");
              resetDownload();
              setStatus(file ? "idle" : status);
            }}
          >
            MP3
          </button>
          <button
            type="button"
            className={`format-chip ${format === "m4a" ? "active" : ""}`}
            onClick={() => {
              setFormat("m4a");
              resetDownload();
              setStatus(file ? "idle" : status);
            }}
          >
            M4A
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
          {status === "converting" ? "Converting…" : `Convert to ${format.toUpperCase()}`}
        </button>

        {status === "ready" && downloadUrl ? (
          <a className="btn btn-download" href={downloadUrl} download={downloadName}>
            Download {format.toUpperCase()}
          </a>
        ) : null}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {status === "ready" ? (
        <p className="success-message">
          Ready — your audio file is available to download.
        </p>
      ) : null}
      {status === "converting" ? (
        <p className="ip-note">Larger videos can take a little longer.</p>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrCodeMaker() {
  const [text, setText] = useState("");
  const [dataUrl, setDataUrl] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  useEffect(() => {
    const value = text.trim();

    if (!value) {
      setDataUrl(null);
      setError(null);
      setStatus("idle");
      return;
    }

    let cancelled = false;
    setStatus("generating");
    setError(null);

    const timer = window.setTimeout(async () => {
      try {
        const url = await QRCode.toDataURL(value, {
          errorCorrectionLevel: "M",
          margin: 2,
          width: 512,
          color: {
            dark: "#0b1210",
            light: "#ffffff",
          },
        });

        if (!cancelled) {
          setDataUrl(url);
          setStatus("ready");
        }
      } catch (err) {
        if (!cancelled) {
          setDataUrl(null);
          setStatus("error");
          setError(
            err instanceof Error
              ? err.message
              : "Could not create a QR code from that text.",
          );
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [text]);

  function downloadName() {
    const slug = text
      .trim()
      .toLowerCase()
      .replace(/https?:\/\//g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);

    return `${slug || "qr-code"}.png`;
  }

  return (
    <div className="converter qr-maker">
      <label className="field">
        <span className="field-label">Text or URL</span>
        <textarea
          className="field-input"
          rows={4}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="https://example.com or any text"
        />
      </label>

      <div className="qr-preview-panel">
        {status === "idle" ? (
          <p className="qr-placeholder">Your QR code will appear here.</p>
        ) : null}

        {status === "generating" ? (
          <p className="qr-placeholder">Generating…</p>
        ) : null}

        {status === "ready" && dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="qr-image" src={dataUrl} alt="Generated QR code" />
        ) : null}

        {status === "error" ? (
          <p className="qr-placeholder">Could not generate QR code.</p>
        ) : null}
      </div>

      <div className="actions">
        {status === "ready" && dataUrl ? (
          <a className="btn btn-download" href={dataUrl} download={downloadName()}>
            Download PNG
          </a>
        ) : (
          <button type="button" className="btn btn-primary" disabled>
            Enter text to generate
          </button>
        )}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {status === "ready" ? (
        <p className="success-message">Ready — download your QR code as a PNG.</p>
      ) : null}
    </div>
  );
}

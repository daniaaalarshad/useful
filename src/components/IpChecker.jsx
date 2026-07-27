"use client";

import { useCallback, useEffect, useState } from "react";

async function fetchPublicIp() {
  const response = await fetch("https://api.ipify.org?format=json", {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Public IP lookup failed.");
  }
  const data = await response.json();
  if (!data.ip) {
    throw new Error("Public IP lookup returned no address.");
  }
  return data.ip;
}

async function fetchRequestIp() {
  const response = await fetch("/api/ip", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Could not read your IP address.");
  }
  const data = await response.json();
  if (!data.ip || data.ip === "unknown") {
    throw new Error("Request IP unavailable.");
  }
  return data.ip;
}

function isLoopback(ip) {
  return ip === "127.0.0.1" || ip === "::1";
}

export function IpChecker() {
  const [status, setStatus] = useState("loading");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const lookup = useCallback(async () => {
    setStatus("loading");
    setError(null);
    setCopied(false);

    try {
      try {
        const ip = await fetchPublicIp();
        setData({
          ip,
          checkedAt: new Date().toISOString(),
          source: "public",
        });
        setStatus("ready");
        return;
      } catch {
        // Fall back to what the app server sees from the request.
      }

      const ip = await fetchRequestIp();
      setData({
        ip,
        checkedAt: new Date().toISOString(),
        source: "request",
      });
      setStatus("ready");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Lookup failed.");
    }
  }, []);

  useEffect(() => {
    void lookup();
  }, [lookup]);

  async function copyIp() {
    if (!data?.ip) return;

    try {
      await navigator.clipboard.writeText(data.ip);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setError("Could not copy to clipboard.");
    }
  }

  const showLocalNote =
    status === "ready" && data !== null && isLoopback(data.ip);

  return (
    <div className="converter ip-checker">
      <div className="ip-panel">
        <p className="ip-label">Your IP address</p>

        {status === "loading" ? (
          <p className="ip-value muted">Checking…</p>
        ) : null}

        {status === "ready" && data ? (
          <>
            <p className="ip-value" title={data.ip}>
              {data.ip}
            </p>
            <p className="ip-meta">
              Checked {new Date(data.checkedAt).toLocaleString()}
            </p>
          </>
        ) : null}

        {status === "error" ? (
          <p className="ip-value muted">Unavailable</p>
        ) : null}
      </div>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => void lookup()}
          disabled={status === "loading"}
        >
          {status === "loading" ? "Checking…" : "Check again"}
        </button>

        {status === "ready" && data ? (
          <button
            type="button"
            className="btn btn-download"
            onClick={() => void copyIp()}
          >
            {copied ? "Copied" : "Copy IP"}
          </button>
        ) : null}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      {showLocalNote ? (
        <p className="ip-note">
          Localhost detected — this usually means the lookup could only see your
          local machine.
        </p>
      ) : null}
    </div>
  );
}

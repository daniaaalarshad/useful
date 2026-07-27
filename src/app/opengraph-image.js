import { ImageResponse } from "next/og";

export const alt = "Useful tools — free online utilities";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background:
            "linear-gradient(165deg, #070d0c 0%, #0c1412 50%, #101c19 100%)",
          color: "#e8f2ee",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            background: "linear-gradient(120deg, #f3faf7, #5ecfba, #e2b56a)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Useful tools
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 36,
            color: "#9eb5ac",
            maxWidth: 820,
            lineHeight: 1.35,
            fontFamily: "ui-sans-serif, system-ui, sans-serif",
          }}
        >
          Free converters, QR codes, and quick helpers — ready in the browser.
        </div>
      </div>
    ),
    { ...size },
  );
}

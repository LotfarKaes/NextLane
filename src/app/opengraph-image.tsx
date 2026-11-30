import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #5b5bd6 0%, #8a5cd6 55%, #2d2d52 100%)",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, opacity: 0.92, marginBottom: 16 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em", maxWidth: 900 }}>
          {siteConfig.tagline}
        </div>
        <div style={{ fontSize: 22, marginTop: 28, opacity: 0.88, maxWidth: 820, lineHeight: 1.4 }}>
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size },
  );
}
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ImageResponse } from "next/og";

export const alt = `${PORTFOLIO_DATA.name} — ${PORTFOLIO_DATA.role}`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#141c17",
          color: "#f7f6f2",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#b7e66b",
          }}
        >
          <span>{`${PORTFOLIO_DATA.monogram} · Portfolio`}</span>
          <span>{PORTFOLIO_DATA.siteUrl.replace("https://", "")}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
            }}
          >
            {PORTFOLIO_DATA.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#c5cdc7",
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            {`${PORTFOLIO_DATA.role} — React, Next.js, Motion & WebGL.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 24,
            fontSize: 20,
            color: "#9aa59d",
          }}
        >
          <span>5+ Years Front-End Craft</span>
          <span>{PORTFOLIO_DATA.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

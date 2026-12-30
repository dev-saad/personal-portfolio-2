import { LOGO_CORE, LOGO_RING } from "@/components/ui/LogoMark";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ImageResponse } from "next/og";

const MARK_SRC = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path d="${LOGO_RING}" fill="#F5B93C"/><path d="${LOGO_CORE}" fill="#F6F1E6"/></svg>`
)}`;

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
          backgroundColor: "#1a0d0c",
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
            color: "#f2b33d",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={MARK_SRC} width={84} height={84} alt="" />
            <span>Portfolio</span>
          </div>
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
              color: "#d8cbc0",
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
            color: "#b3a095",
          }}
        >
          <span>6+ Years Front-End Craft</span>
          <span>{PORTFOLIO_DATA.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

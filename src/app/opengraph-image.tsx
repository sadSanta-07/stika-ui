import { ImageResponse } from "next/og";

export const alt = "Stika – React Stickers & SVG Sticker Library";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#ffffff",
          backgroundImage:
            "radial-gradient(#d4d4d8 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#181715",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 3.5c2.2 0 3.7 3.6 5.6 4.5 1.9.9 5.7-.2 6.8 1.6 1.1 1.8-1.5 4.8-1.5 6.9s2.6 5.1 1.5 6.9c-1.1 1.8-4.9.7-6.8 1.6-1.9.9-3.4 4.5-5.6 4.5s-3.7-3.6-5.6-4.5c-1.9-.9-5.7.2-6.8-1.6-1.1-1.8 1.5-4.8 1.5-6.9S2.5 11.4 3.6 9.6c1.1-1.8 4.9-.7 6.8-1.6C12.3 7.1 13.8 3.5 16 3.5Z"
                fill="#2563eb"
                stroke="#181715"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="13" cy="14.5" r="1.4" fill="#ffffff" />
              <circle cx="19" cy="14.5" r="1.4" fill="#ffffff" />
              <path
                d="M13.2 18.5c.8 1.1 2 1.6 2.8 1.6s2-.5 2.8-1.6"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span
              style={{
                fontSize: "40px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              Stika
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#181715",
              color: "#ffffff",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            npm i stika-ui
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#181715",
            }}
          >
            Die-cut SVG stickers for React.
          </div>
          <div
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "#52525b",
              maxWidth: "920px",
            }}
          >
            Browse built-in and community stickers, draw your own in the browser, and export as
            React components, SVG, or PNG.
          </div>
        </div>

        {/* Bottom feature pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {["Sticker Library", "Online SVG Maker", "16:9 Playground", "React & Next.js"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: "14px",
                  backgroundColor: "#f4f4f5",
                  border: "1px solid #e4e4e7",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "#181715",
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

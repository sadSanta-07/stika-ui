
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Stika — A sticker library and SVG maker for React";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [fontData, logoBase64] = await Promise.all([
    readFile(
      path.join(process.cwd(), "src/app/fonts/InstrumentSerif-Italic.ttf"),
    ),
    readFile(
      path.join(process.cwd(), "src/app/favicon.ico"),
      "base64",
    ),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 66px",
          background: "#faf9f6",
          color: "#181715",
          fontFamily: "Arial",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: "absolute",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.10), transparent 70%)",
            right: "-120px",
            top: "-180px",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.06), transparent 70%)",
            left: "-180px",
            bottom: "-280px",
            display: "flex",
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "13px",
            }}
          >
            <img
              src={`data:image/png;base64,${logoBase64}`}
              width={54}
              height={50}
              style={{ objectFit: "contain" }}
            />

            <span
              style={{
                fontSize: "30px",
                fontWeight: 800,
                letterSpacing: "-1.5px",
              }}
            >
              stika
            </span>

            <span
              style={{
                fontSize: "14px",
                color: "#a1a1aa",
                marginLeft: "4px",
              }}
            >
              / sticker library
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              padding: "16px 26px",
              border: "1px solid #e7e5e4",
              borderRadius: "12px",
              background: "#ffffff",
              fontSize: "21px",
              fontWeight: 600,
              color: "#27272a",
            }}
          >
            npm i stika-ui
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            position: "relative",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "2px",
              color: "#2563eb",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#2563eb",
              }}
            />
            YOUR CREATIVE TOOLKIT
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-4px",
            }}
          >
            <span>Stickers made</span>

            <div style={{ display: "flex", gap: "18px" }}>
              <span>for</span>

              <span
                style={{
                  fontFamily: "Instrument Serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                  color: "#2563eb",
                  letterSpacing: "-2px",
                }}
              >
                developers.
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: "23px",
              lineHeight: 1.5,
              color: "#71717a",
              maxWidth: "790px",
              marginTop: "4px",
            }}
          >
            Browse stickers, create your own SVGs, and export them
            as React components, SVG or PNG.
          </div>
        </div>

        {/* Bottom feature tags */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e7e5e4",
            paddingTop: "22px",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            {[
              "Sticker Library",
              "Online SVG Maker",
              "React & Next.js",
            ].map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "11px 16px",
                  borderRadius: "9px",
                  border: "1px solid #e7e5e4",
                  background: "#ffffff",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#52525b",
                }}
              >
                {label}
              </div>
            ))}
          </div>

          <span
            style={{
              fontSize: "16px",
              color: "#a1a1aa",
              fontWeight: 600,
            }}
          >
            stika-ui.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Instrument Serif",
          data: fontData,
          style: "italic",
          weight: 400,
        },
      ],
    },
  );
}

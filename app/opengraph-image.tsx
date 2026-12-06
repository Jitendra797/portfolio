import { ImageResponse } from "next/og";

// The preview card shown when the site link is shared (LinkedIn, WhatsApp, X).
export const alt = "Jitendra Maddi · Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          JM<span style={{ color: "#10b981" }}>.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            Jitendra Maddi
          </div>
          <div
            style={{
              marginTop: 24,
              maxWidth: 920,
              fontSize: 38,
              lineHeight: 1.35,
              color: "#a1a1aa",
            }}
          >
            Software engineer building scalable full-stack web apps with React,
            Next.js and AWS.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            color: "#a1a1aa",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: "#10b981",
            }}
          />
          React · Next.js · TypeScript · Node.js · AWS
        </div>
      </div>
    ),
    size,
  );
}

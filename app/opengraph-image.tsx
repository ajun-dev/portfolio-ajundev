import { ImageResponse } from "next/og";

export const alt =
  "Arjuna Dwi Wijaksono, UI/UX Designer & Frontend Developer Portfolio";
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
          backgroundColor: "#F9F8F5",
          padding: "64px 72px",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>AjunDev</span>
            <span style={{ color: "#1F3D2B" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid #BBF7D0",
              backgroundColor: "#F0FDF4",
              color: "#15803D",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Tersedia untuk Full-Time · Magang · Remote
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: 940,
            }}
          >
            Merancang dan membangun tampilan web yang rapi, responsif, dan nyaman dipakai.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#4B5563",
              lineHeight: 1.4,
            }}
          >
            Arjuna Dwi Wijaksono, UI/UX Designer &amp; Frontend Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E7EB",
            paddingTop: 28,
            fontSize: 20,
            color: "#374151",
          }}
        >
          <div style={{ display: "flex", gap: 28 }}>
            <span style={{ fontWeight: 700, color: "#1F3D2B" }}>
              10 Web Live di Vercel
            </span>
            <span>·</span>
            <span style={{ fontWeight: 700, color: "#1F3D2B" }}>
              5 Studi Kasus Figma
            </span>
            <span>·</span>
            <span>React · Next.js · TypeScript · Tailwind</span>
          </div>
          <span style={{ color: "#6B7280" }}>portfolio-ajundev.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

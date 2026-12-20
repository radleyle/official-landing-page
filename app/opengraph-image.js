import { ImageResponse } from "next/og";

export const alt = "Radley Le — Full-Stack Developer · AI/ML Engineer";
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
          padding: "72px 80px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#34d399",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>
            Radley Le
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#b4b4bd" }}>
            Full-Stack Developer · AI/ML Engineer · ICML Author
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 24px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fafafa",
            }}
          >
            <div
              style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#34d399" }}
            />
            Open to new-grad roles · Summer 2027
          </div>
          <div style={{ display: "flex", color: "#b4b4bd" }}>CS @ Bucknell University</div>
        </div>
      </div>
    ),
    size
  );
}

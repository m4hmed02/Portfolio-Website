import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Ahmed (ahmeddecodes) — Full Stack & Mobile App Developer";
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
          padding: "80px",
          color: "#f8fafc",
          background:
            "linear-gradient(135deg, #0f172a 0%, #111827 55%, #1d4ed8 150%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            color: "#93c5fd",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 4,
            marginBottom: 28,
          }}
        >
          ahmeddecodes
        </div>
        <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
          Muhammad Ahmed
        </div>
        <div style={{ color: "#bfdbfe", fontSize: 36, marginTop: 22 }}>
          Full Stack &amp; Mobile App Developer
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 24, marginTop: 32 }}>
          Islamabad, Pakistan
        </div>
      </div>
    ),
    size
  );
}

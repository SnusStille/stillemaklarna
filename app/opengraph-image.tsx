import { ImageResponse } from "next/og";
import { julia } from "@/app/config/julia";

export const alt = "Julia Stille – fastighetsmäklare i Helsingborg";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        backgroundColor: "#111110",
        color: "#fafaf8",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 84px",
        width: "100%",
      }}
    >
      <div
        style={{
          borderTop: "1px solid rgba(250,250,248,0.42)",
          display: "flex",
          paddingTop: "24px",
        }}
      >
        <span style={{ fontSize: 20, textTransform: "uppercase" }}>
          {julia.title}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Georgia, serif",
            fontSize: 112,
            fontWeight: 400,
            lineHeight: 0.9,
          }}
        >
          <span>{julia.name}</span>
        </div>
        <span style={{ color: "#c2c2bd", fontSize: 26 }}>{julia.intro}</span>
      </div>
      <div
        style={{
          borderTop: "1px solid rgba(250,250,248,0.2)",
          color: "#c2c2bd",
          display: "flex",
          fontSize: 17,
          justifyContent: "space-between",
          paddingTop: "20px",
        }}
      >
        <span>{julia.areas.join(" · ")}</span>
        <span>JULIA STILLE</span>
      </div>
    </div>,
    size
  );
}
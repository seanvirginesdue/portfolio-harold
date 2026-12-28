import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "linear-gradient(135deg, #ffffff 20%, #bcd6fb 100%)",
        color: "#1d1d1f",
      }}
    >
      <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, letterSpacing: -4, maxWidth: 960 }}>
        {profile.headline}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 34 }}>
        <div
          style={{
            width: 76,
            height: 76,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 38,
            background: "#1d1d1f",
            color: "#fff",
          }}
        >
          {profile.monogram}
        </div>
        {`${profile.name}, ${profile.jobTitle}`}
      </div>
    </div>,
    size,
  );
}

import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 32,
        background: "#1d1d1f",
        color: "#fff",
        fontSize: profile.monogram.length > 1 ? 28 : 36,
      }}
    >
      {profile.monogram}
    </div>,
    size,
  );
}

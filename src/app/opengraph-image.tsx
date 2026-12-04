import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#09090b",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 28, color: "#2dd4bf", fontFamily: "monospace" }}>{profile.role}</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 16, letterSpacing: -2 }}>{profile.name}</div>
        <div style={{ fontSize: 32, color: "#a1a1aa", marginTop: 24, maxWidth: 900 }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}

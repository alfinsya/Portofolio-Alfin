import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt =
  "Alfin Syawalan — Software Engineering, AI Engineering, and Data Analytics. Bandung, Indonesia.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#111410",
          color: "#eeeee5",
          display: "flex",
          flexDirection: "column",
          padding: "60px 70px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#c5e8bc",
            letterSpacing: 3,
          }}
        >
          <span>SOFTWARE & INTELLIGENCE</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
        <div
          style={{
            fontSize: 102,
            letterSpacing: -7,
            marginTop: 70,
            display: "flex",
          }}
        >
          ALFIN SYAWALAN<span style={{ color: "#c5e8bc" }}>.</span>
        </div>
        <div
          style={{
            width: 900,
            display: "flex",
            marginTop: 35,
            fontSize: 32,
            letterSpacing: -1,
            lineHeight: 1.3,
            color: "#a3a89b",
          }}
        >
          {profile.tagline}
        </div>
        <div
          style={{
            marginTop: "auto",
            paddingTop: 25,
            display: "flex",
            borderTop: "1px solid #343b31",
            fontSize: 14,
            letterSpacing: 2,
            color: "#a3a89b",
          }}
        >
          {profile.focus.join(" · ")}
        </div>
      </div>
    ),
    { ...size },
  );
}

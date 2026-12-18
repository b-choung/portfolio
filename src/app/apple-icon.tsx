import { ImageResponse } from "next/og";

// Home-screen icon: full-bleed (iOS rounds the corners itself), same mark as icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F7E8A6" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M8 7 V18.5" fill="none" stroke="#292722" strokeWidth="4" strokeLinecap="round" />
          <circle cx="13.5" cy="18.5" r="5.5" fill="none" stroke="#292722" strokeWidth="4" />
          <circle cx="25" cy="23.5" r="2.5" fill="#292722" />
        </svg>
      </div>
    ),
    size,
  );
}

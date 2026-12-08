import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#292722",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            width: "11px",
            height: "11px",
            borderRadius: "40% 60% 55% 45%",
            background: "#f7e8a6",
          }}
        />
      </div>
    ),
    { ...size }
  );
}

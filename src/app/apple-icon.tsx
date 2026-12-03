import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS ignores SVG favicons — render the same mark as a PNG at build time. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#07080a",
      }}
    >
      <svg width="120" height="120" viewBox="0 0 64 64">
        <path
          d="M17 22l10 10-10 10"
          fill="none"
          stroke="#c8ff3d"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M32 44h15" stroke="#e8eaed" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>,
    size,
  );
}

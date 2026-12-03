import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["Next.js", "NestJS", "Angular", "React", "Node.js", "PostgreSQL", "AWS"];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#07080a",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(200,255,61,0.18), transparent 45%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
        color: "#e8eaed",
        fontFamily: "monospace",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#7b8491" }}>
        <span style={{ color: "#c8ff3d" }}>~/</span>
        <span>{siteUrl.host}</span>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, color: "#c8ff3d" }}>
          <span style={{ width: 12, height: 12, borderRadius: 12, background: "#c8ff3d" }} />
          available
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontFamily: "sans-serif", fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 44, fontFamily: "sans-serif", color: "#c8ff3d", marginTop: 16 }}>{profile.role}</div>
        <div style={{ fontSize: 28, fontFamily: "sans-serif", color: "#a3abb7", marginTop: 24, maxWidth: 900 }}>
          Multi-tenant platforms · payment systems · AI products
        </div>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {stack.map((s) => (
          <div
            key={s}
            style={{
              display: "flex",
              border: "2px solid #2a313b",
              borderRadius: 10,
              padding: "8px 18px",
              fontSize: 24,
              color: "#a3abb7",
            }}
          >
            {s}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}

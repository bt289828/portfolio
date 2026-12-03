import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope so the image stays statically prerendered.
const photoData = await readFile(join(process.cwd(), "assets/og-photo.jpg"), "base64");
const photoSrc = `data:image/jpeg;base64,${photoData}`;

const stack = ["Angular", "React", "Next.js", "Node.js", "NestJS", "AWS"];

/** Social preview: intro on the left, headshot on the right. Rendered once at build time. */
export default async function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#07080a", color: "#e8eaed" }}>
      <div
        style={{
          width: 600,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px, 48px 48px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "#7b8491",
            fontFamily: "monospace",
          }}
        >
          <span style={{ color: "#c8ff3d" }}>~/</span>
          <span>{siteUrl.host}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#a3abb7", fontFamily: "monospace" }}>Hi, I&apos;m</div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1, marginTop: 8 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 44, color: "#c8ff3d", marginTop: 14, fontStyle: "italic" }}>{profile.role}</div>
          <div style={{ fontSize: 24, color: "#a3abb7", marginTop: 22 }}>
            {`${profile.yearsOfExperience} years · Noida, India · Open to senior roles`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {stack.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                border: "2px solid #2a313b",
                borderRadius: 10,
                padding: "6px 14px",
                fontSize: 20,
                color: "#a3abb7",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: 600, height: "100%", display: "flex", position: "relative" }}>
        <img src={photoSrc} width={630} height={630} alt="" style={{ objectFit: "cover", width: 600, height: 630 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #07080a 0%, rgba(7,8,10,0) 30%)",
          }}
        />
      </div>
    </div>,
    size,
  );
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, AI Engineer (GenAI & Computer Vision)`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const avatar = await readFile(join(process.cwd(), "src/assets/og-avatar.png"));
const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

export default async function OpengraphImage() {
  const accent = "#FFC233";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0b0b",
          color: "#F3EFE7",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#9a958c", letterSpacing: 3 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
            OPEN TO ROLES · OPEN TO RELOCATE
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 128, fontWeight: 700, lineHeight: 0.9, letterSpacing: -5 }}>Ayisha</div>
            <div style={{ display: "flex", fontSize: 128, fontWeight: 700, lineHeight: 0.9, letterSpacing: -5 }}>
              Rima M<span style={{ color: accent }}>.</span>
            </div>
            <div style={{ display: "flex", marginTop: 30, fontSize: 36, fontWeight: 600 }}>
              AI Engineer <span style={{ color: accent, margin: "0 14px" }}>/</span> GenAI &amp; Computer Vision
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, fontSize: 22 }}>
            {["RAG & Agents", "Computer Vision", "GCP certified"].map((t) => (
              <div
                key={t}
                style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: "1px solid #2a2a2a", color: "#cfcac1" }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", width: 360, position: "relative", alignItems: "flex-end", justifyContent: "center" }}>
          <div
            style={{
              position: "absolute",
              bottom: -64,
              left: 40,
              width: 280,
              height: 440,
              background: "linear-gradient(180deg, #1c1a17, #0b0b0b)",
              border: `2px solid ${accent}`,
              borderBottom: "none",
              boxShadow: "0 0 70px -10px rgba(255,194,51,0.5)",
              borderRadius: "12px 12px 0 0",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={avatarSrc} width={380} height={434} style={{ position: "absolute", bottom: -64, left: -10 }} alt="" />
        </div>
      </div>
    ),
    { ...size },
  );
}

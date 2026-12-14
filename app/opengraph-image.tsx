import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0E0F0C",
          color: "#D8D6CC",
          padding: "72px 80px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#8A8A80" }}>
          {site.prompt.user}@{site.prompt.host}:~$&nbsp;<span style={{ color: "#D8D6CC" }}>cd home</span>
          <span style={{ width: 16, height: 30, marginLeft: 8, background: "#E3A548" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 96, color: "#F2EFE4", lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#E3A548", letterSpacing: 4 }}>&gt;&gt;&gt; AI ENGINEER</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#3A3D35", letterSpacing: 4 }}>
          {".:*:.+".repeat(14)}
        </div>
      </div>
    ),
    size,
  );
}

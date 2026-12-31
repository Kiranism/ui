import { ImageResponse } from "next/og"
import catalog from "@/content/docs/components/meta.json"
import { variations } from "@/registry/__index__"

export const dynamic = "force-static"

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 76,
        background: "linear-gradient(125deg,#101318 40%,#142b32 100%)",
        color: "#fafafa",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 40,
          letterSpacing: -2,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#fafafa",
            color: "#101318",
            borderRadius: 14,
            width: 58,
            height: 58,
            marginRight: 18,
            fontWeight: 700,
          }}
        >
          K
        </div>
        kiranism/ui
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontWeight: 700,
          fontSize: 92,
          letterSpacing: -5,
          lineHeight: 1.03,
        }}
      >
        <span>React components</span>
        <span style={{ color: "#97ebd8" }}>powered by UI SDK</span>
      </div>
      <div style={{ display: "flex", fontSize: 31, color: "#d3dde0" }}>
        {catalog.pages.length} components · {variations.length} variations ·
        Agent View
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}

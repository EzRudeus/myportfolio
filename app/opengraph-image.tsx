import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { brandContent, heroContent, seoContent } from "@/lib/site-data";

export const alt = seoContent.socialImageAlt;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public", brandContent.logoImage));
  const src = "data:image/jpeg;base64," + photo.toString("base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 18% 18%, rgba(255,255,255,0.16), transparent 22%), radial-gradient(circle at 84% 18%, rgba(255,255,255,0.12), transparent 18%), linear-gradient(180deg, #090909 0%, #020202 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={src} width={88} height={88} style={{ borderRadius: 44 }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              {brandContent.name}
            </div>
            <div
              style={{
                fontSize: 14,
                textTransform: "uppercase",
                letterSpacing: "0.28em",
                color: "rgba(255,255,255,0.58)",
              }}
            >
              {brandContent.tagline}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 840,
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 74,
              lineHeight: 0.96,
              fontWeight: 900,
              letterSpacing: "-0.06em",
            }}
          >
            {heroContent.title}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.74)",
            }}
          >
            {seoContent.description}
          </div>
        </div>

        <div style={{ color: "#9affcb", fontSize: 22 }}>{brandContent.siteUrl}</div>
      </div>
    ),
    size,
  );
}

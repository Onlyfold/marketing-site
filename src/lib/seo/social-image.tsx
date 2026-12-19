import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { trustBadgeLabels } from "@/components/ui/trust-badges.content";
import { heroContent } from "@/sections/hero/hero.content";
import { loadGoogleFont } from "./load-google-font";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Hex copies of the theme tokens: `ImageResponse` cannot read CSS variables. */
const COLORS = {
  ink: "#151e1c",
  sage: "#8fd3b4",
  white: "#ffffff",
  body: "rgb(255 255 255 / 0.72)",
} as const;

async function brandLogoDataUrl(): Promise<string> {
  const file = await readFile(
    path.join(process.cwd(), "public/images/brand/onlyfold-logo-white.svg"),
  );
  return `data:image/svg+xml;base64,${file.toString("base64")}`;
}

/** 1200×630 card shared by opengraph-image and twitter-image. */
export async function renderSocialImage(): Promise<ImageResponse> {
  const { highlighted, rest } = heroContent.headline;
  const headline = `${highlighted}${rest}`;
  // Uppercased here, not in CSS: the font subset below only holds the letters it is given.
  const eyebrow = trustBadgeLabels.whatsapp.toUpperCase();
  const description = siteConfig.description;

  const [logo, medium] = await Promise.all([
    brandLogoDataUrl(),
    loadGoogleFont("DM Sans", 500, `${headline}${eyebrow}${description}`),
  ]);

  const fonts = medium
    ? [
        {
          name: "DM Sans",
          data: medium,
          weight: 500 as const,
          style: "normal" as const,
        },
      ]
    : [];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: COLORS.ink,
        fontFamily: "DM Sans",
        color: COLORS.white,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
      <img src={logo} alt="" width={235} height={49} />

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: 4,
            color: COLORS.sage,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: -2.3,
            maxWidth: 1000,
          }}
        >
          <span style={{ color: COLORS.sage }}>{highlighted}</span>
          <span>{rest.trim()}</span>
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 500,
            color: COLORS.body,
            maxWidth: 900,
          }}
        >
          {description}
        </div>
      </div>
    </div>,
    { ...SOCIAL_IMAGE_SIZE, fonts },
  );
}

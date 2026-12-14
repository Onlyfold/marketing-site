import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import {
  buildMetadata,
  viewport as siteViewport,
} from "@/lib/seo/build-metadata";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  // Variable with the optical-size axis, as the design system loads it; static
  // weights render large headings ~12% wider and break lines differently.
  axes: ["opsz"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = buildMetadata();
export const viewport: Viewport = siteViewport;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={siteConfig.language} className={dmSans.variable}>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        {/* Vercel-hosted scripts; skipped elsewhere so local production runs stay error-free. */}
        {env.isVercel && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}

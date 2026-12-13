import "@fontsource-variable/onest";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { profile } from "@/content/portfolio.json";

export const viewport: Viewport = { themeColor: "#0f0f0f", viewportFit: "cover" };
const title = `${profile.name} — ${profile.role}`;
const description = profile.bio;
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : "http://127.0.0.1:3000"),
  ),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  other: { "page-type": "software", "site-kind": "software" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-type="software"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      data-ground="sage"
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
      </head>
      <body>
        {/* Software · soot-pale-lime · Onest / JetBrains Mono · triptych · sage · soft · nav-mega · footer-dark · close-type · space · tonal · arc · fluted-glass · counter-rolls · marquee-row */}
        {children}
      </body>
    </html>
  );
}

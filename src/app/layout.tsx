import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hakka-Spark｜客語微光",
  description: "每天一點點，讓客語自然走進生活。",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#236657",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}

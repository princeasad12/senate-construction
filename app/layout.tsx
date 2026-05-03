import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vantage Construction | Premium Building Services",
  description:
    "From ground-breaking to ribbon-cutting — Vantage delivers commercial and residential construction with unmatched precision, speed, and quality.",
  keywords:
    "construction, commercial construction, residential construction, general contractor, masonry, renovation",
  openGraph: {
    title: "Vantage Construction",
    description: "We Build What Others Can't.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
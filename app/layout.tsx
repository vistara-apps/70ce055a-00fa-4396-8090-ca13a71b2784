import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/Providers";

export const metadata: Metadata = {
  title: "EventBadge - Mint Verifiable Attendance Badges",
  description: "Mint verifiable attendance badges for events and streams on Base.",
  openGraph: {
    title: "EventBadge",
    description: "Mint verifiable attendance badges for events and streams on Base.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

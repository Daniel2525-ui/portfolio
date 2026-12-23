import type { Metadata } from "next";
import { SITE_URL } from "./site-url";
import { Bricolage_Grotesque, Caveat, Figtree } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "./motion-bits";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

// Handwriting in the Solutions scenes (ledger and sticky notes).
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Wisdom Builds — Software for businesses",
  description:
    "Wisdom Builds makes websites and online systems that make your business easier to run. Based in Cabadbaran City, Philippines.",
  // The picture is app/opengraph-image.png.
  openGraph: { type: "website", siteName: "Wisdom Builds", url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${bricolage.variable} ${caveat.variable} antialiased`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

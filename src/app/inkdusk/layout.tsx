import type { Metadata } from "next";
import {
  Abril_Fatface,
  Courier_Prime,
  Libre_Franklin,
  Barlow_Condensed,
} from "next/font/google";
import StudioShell from "./StudioShell";

// The studio speaks in one plain face. Each game keeps its own lettering.
const text = Libre_Franklin({ subsets: ["latin"], variable: "--font-text" });
const sanCorvo = Abril_Fatface({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-title",
});
const clock = Courier_Prime({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-clock",
});
const colorRain = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "900"],
  variable: "--font-rain",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ivandroneto.online"),
  twitter: { card: "summary_large_image" },
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${text.variable} ${sanCorvo.variable} ${clock.variable} ${colorRain.variable}`}
    >
      <StudioShell>{children}</StudioShell>
    </div>
  );
}

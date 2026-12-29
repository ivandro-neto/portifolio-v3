import type { Metadata } from "next";
import ColorRainPage from "./ColorRainPage";

const title = "Color Rain | InkDusk";
const description =
  "Dodge the rain. Every drop is a note. An arcade game with sixteen songs, playable in the browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/inkdusk/color-rain" },
  openGraph: {
    title,
    description,
    url: "/inkdusk/color-rain",
    siteName: "InkDusk",
    images: [{ url: "/inkdusk/color-rain-2-share.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ColorRainPage />;
}

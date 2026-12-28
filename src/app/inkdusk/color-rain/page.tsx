import type { Metadata } from "next";
import ColorRainPage from "./ColorRainPage";

const title = "Color Rain | InkDusk";
const description =
  "An arcade game for all ages. Dodge the coloured rain for as long as you can.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/inkdusk/color-rain" },
  openGraph: {
    title,
    description,
    url: "/inkdusk/color-rain",
    siteName: "InkDusk",
    images: [{ url: "/inkdusk/color-rain-share.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ColorRainPage />;
}

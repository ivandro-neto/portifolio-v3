import type { Metadata } from "next";
import SanCorvoPage from "./SanCorvoPage";

const title = "The Crows of San Corvo | InkDusk";
const description =
  "A 2D run-and-gun noir set over one night in 1964. In development for Windows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/inkdusk/the-crows-of-san-corvo" },
  openGraph: {
    title,
    description,
    url: "/inkdusk/the-crows-of-san-corvo",
    siteName: "InkDusk",
    images: [{ url: "/inkdusk/san-corvo-share.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <SanCorvoPage />;
}

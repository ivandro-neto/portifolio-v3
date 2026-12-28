import type { Metadata } from "next";
import StudioPage from "./StudioPage";

const title = "InkDusk | Independent game studio";
const description =
  "InkDusk is Ivandro Neto's independent game studio. See its games.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/inkdusk" },
  openGraph: {
    title,
    description,
    url: "/inkdusk",
    siteName: "InkDusk",
    images: [{ url: "/inkdusk/share.jpg", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <StudioPage />;
}

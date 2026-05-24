import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { homeKeywords } from "@/lib/keywords";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Industrial Equipment & Engineering Supplies Malta",
  description:
    "Precision industrial equipment, power tools, safety gear, hydraulics, and electrical supply for serious engineering. Joseph Bezzina & Co Ltd — Malta & EU.",
  path: "/",
  keywords: homeKeywords,
});

export default function Page() {
  return <HomePage />;
}

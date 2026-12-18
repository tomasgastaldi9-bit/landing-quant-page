import type { Metadata } from "next";
import { ResearchLanding } from "@/components/quantbot-lab/research-landing";

const publicUrl = "https://quantbot.operia.website";
const title = "QuantBot · Quantitative Research Lab";
const description = "Develop and evaluate trading ideas using historical data, backtesting, and out-of-sample validation. Illustrative demo with no real capital at risk.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: publicUrl },
  openGraph: {
    title,
    description,
    url: publicUrl,
    siteName: "QuantBot",
    locale: "en_US",
    type: "website",
    images: [{ url: publicUrl + "/branding/quantbot-lab-og-en.png", width: 1200, height: 630, alt: "QuantBot. Quantitative Research Lab." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [publicUrl + "/branding/quantbot-lab-og-en.png"],
  },
};

export default function Home() {
  return <ResearchLanding />;
}

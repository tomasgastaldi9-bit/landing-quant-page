import type { Metadata } from "next";
import { ResearchLanding } from "@/components/quantbot-lab/research-landing";

const publicUrl = "https://quantbot.operia.website";
const title = "QuantBot · Laboratorio de investigación cuantitativa";
const description = "Diseñá y evaluá ideas de trading con datos históricos, backtesting y validación independiente. Demo ilustrativa, sin operar capital real.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: publicUrl },
  openGraph: {
    title,
    description,
    url: publicUrl,
    siteName: "QuantBot",
    locale: "es_AR",
    type: "website",
    images: [{ url: publicUrl + "/branding/quantbot-lab-og.png", width: 1200, height: 630, alt: "QuantBot. Laboratorio de investigación cuantitativa." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [publicUrl + "/branding/quantbot-lab-og.png"],
  },
};

export default function Home() {
  return <ResearchLanding />;
}

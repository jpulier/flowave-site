import type { Metadata } from "next";
import Aeo from "@/components/aeo/Aeo";
import { FAQ } from "@/components/aeo/faq";

const description =
  "FloWave is an AEO agency built by a lead gen team. We get brands recommended in ChatGPT, Claude, Perplexity and Google AI answers, and turn those answers into leads.";

export const metadata: Metadata = {
  title: "AEO Agency: Get Recommended by ChatGPT, Claude and Google AI",
  description,
  alternates: { canonical: "https://flowave.co/aeo" },
  openGraph: {
    title: "FloWave AEO: Get recommended when buyers ask AI",
    description,
    url: "https://flowave.co/aeo",
  },
  twitter: {
    title: "FloWave AEO: Get recommended when buyers ask AI",
    description,
  },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AEO (answer engine optimization)",
    serviceType: "Answer engine optimization",
    url: "https://flowave.co/aeo",
    description,
    provider: { "@type": "Organization", name: "FloWave", url: "https://flowave.co" },
    areaServed: "US",
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: "5000",
        priceCurrency: "USD",
        unitText: "MONTH",
      },
      description: "Monthly AEO retainer, starting at $5,000 a month. Starts with a free AI visibility scan.",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Page() {
  return (
    <>
      <Aeo />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

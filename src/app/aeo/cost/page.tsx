import type { Metadata } from "next";
import CostPage from "@/components/aeo/CostPage";
import { COST_FAQ } from "@/components/aeo/cost";

const description =
  "AEO agencies that publish prices start at $3,000 to $5,000 a month, and full-service programs run $10,000 a month and up. Real prices from each agency's own site.";

export const metadata: Metadata = {
  title: "How Much Does AEO Cost in 2026? Real Agency Prices",
  description,
  alternates: { canonical: "https://flowave.co/aeo/cost" },
  openGraph: { type: "article", title: "How much does AEO cost in 2026?", description, url: "https://flowave.co/aeo/cost" },
  twitter: { title: "How much does AEO cost in 2026?", description },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How much does AEO cost in 2026?",
    description,
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    author: { "@type": "Organization", name: "FloWave", url: "https://flowave.co" },
    publisher: { "@type": "Organization", name: "FloWave", url: "https://flowave.co" },
    mainEntityOfPage: "https://flowave.co/aeo/cost",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COST_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function Page() {
  return (
    <>
      <CostPage />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

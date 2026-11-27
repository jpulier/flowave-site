import type { Metadata } from "next";
import BestList from "@/components/aeo/BestList";
import { AGENCIES, LISTS_READ } from "@/components/aeo/agencies";

const description = `We read ${LISTS_READ} "best AEO agency" lists from 2026, counted which agencies they name most, and checked each agency's own site for what they do and what they charge.`;

export const metadata: Metadata = {
  title: "The Best AEO Agencies in 2026, by What They're Best For",
  description,
  alternates: { canonical: "https://flowave.co/aeo/best-aeo-agencies" },
  openGraph: {
    type: "article",
    title: "The best AEO agencies in 2026, by what they're best for",
    description,
    url: "https://flowave.co/aeo/best-aeo-agencies",
  },
  twitter: { title: "The best AEO agencies in 2026, by what they're best for", description },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The best AEO agencies in 2026, by what they're best for",
    description,
    datePublished: "2026-11-27",
    dateModified: "2026-11-27",
    author: { "@type": "Organization", name: "FloWave", url: "https://flowave.co" },
    publisher: { "@type": "Organization", name: "FloWave", url: "https://flowave.co" },
    mainEntityOfPage: "https://flowave.co/aeo/best-aeo-agencies",
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "AEO agencies named most across 2026 best-of lists",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: AGENCIES.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Organization", name: a.name, url: a.url, description: a.does },
    })),
  },
];

export default function Page() {
  return (
    <>
      <BestList />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}

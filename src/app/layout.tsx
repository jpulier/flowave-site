import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flowave.co"),
  title: {
    default: "Flowave | Agentic Acquisition for High-Value Advertisers",
    template: "%s | Flowave",
  },
  description:
    "Flowave is a data company that buys attention. Agentic funnels turn ad spend into qualified customers in real time, starting with personal injury and consumer finance.",
  keywords: [
    "AI lead generation",
    "performance lead generation",
    "autonomous AI marketing",
    "organic distribution",
    "lead generation infrastructure",
    "AI customer acquisition",
    "performance marketing",
  ],
  alternates: { canonical: "https://flowave.co" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Flowave",
    title: "Flowave | Agentic Acquisition for High-Value Advertisers",
    description:
      "Flowave is a data company that buys attention. Agentic funnels turn ad spend into qualified customers in real time.",
    url: "https://flowave.co",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Flowave — AI-Native Lead Generation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flowave | Agentic Acquisition for High-Value Advertisers",
    description:
      "Flowave is a data company that buys attention. Agentic funnels turn ad spend into qualified customers in real time.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-[family-name:var(--font-inter)] antialiased`}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Flowave",
              legalName: "Flowave Media Inc.",
              url: "https://flowave.co",
              logo: "https://flowave.co/logo.png",
              description:
                "Flowave is a data company that buys attention. Agentic funnels turn ad spend into qualified customers in real time.",
              foundingDate: "2026",
              founders: [
                {
                  "@type": "Person",
                  name: "Jake Pulier",
                  sameAs:
                    "https://www.linkedin.com/in/jake-pulier-bb0152150/",
                },
                {
                  "@type": "Person",
                  name: "Shane Hackett",
                  sameAs:
                    "https://www.linkedin.com/in/shanehackettus/",
                },
              ],
              sameAs: [
                "https://www.linkedin.com/in/jake-pulier-bb0152150/",
                "https://www.linkedin.com/in/shanehackettus/",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                email: "jake@flowave.co",
                contactType: "Sales",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Flowave",
              url: "https://flowave.co",
            }),
          }}
        />
      </body>
    </html>
  );
}

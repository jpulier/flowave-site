/* Data for /aeo/cost. Prices from each company's own site, checked Nov 26 2026. */

export const PRICES: { name: string; from: string; terms: string; range: string; source: string; us?: boolean }[] = [
  {
    name: "WebFX",
    from: "From $3,000 a month",
    terms: "Six-month commitment.",
    range: "Published tiers from $3,000 up to $68,250 a month, then custom enterprise.",
    source: "https://www.webfx.com/seo/pricing/ai-seo/",
  },
  {
    name: "RevenueZen",
    from: "From $3,000 a month",
    terms: "Month to month, with optional discounted 6 and 12 month contracts.",
    range: "$3,000, $5,000, $7,000 and $10,000 a month, enterprise above $10,000.",
    source: "https://revenuezen.com/pricing/",
  },
  {
    name: "FloWave",
    from: "From $5,000 a month",
    terms: "Starts with a free AI visibility scan.",
    range: "Larger programs with more questions, brands or locations cost more.",
    source: "/aeo",
    us: true,
  },
  {
    name: "Omniscient Digital",
    from: "From $120,000 a year",
    terms: "Full-service engagements.",
    range: "About $10,000 a month at the starting price.",
    source: "https://beomniscient.com/services/answer-engine-optimization/",
  },
];

export const COST_FAQ: { q: string; a: string }[] = [
  {
    q: "How much does an AEO agency cost per month?",
    a: "Among agencies that publish prices, AEO starts at $3,000 to $5,000 a month (WebFX and RevenueZen from $3,000, FloWave from $5,000). Larger full-service programs run $10,000 a month and up; Omniscient Digital starts at $120,000 a year. Most of the agencies named most often don't publish prices.",
  },
  {
    q: "Is AEO cheaper than SEO?",
    a: "Usually not. Many agencies sell AEO on top of SEO: the same technical and content work, plus tracking across AI assistants and more off-site work like list placements, PR and podcasts.",
  },
  {
    q: "Can I do AEO myself?",
    a: "Yes, if you have time to write and do outreach. Start with a tracking tool so you can see which assistants name you and which sources they cite. Visibled's plans are free, $49, $149 and $399 a month. Then fix AI crawler access, write pages that answer your buyers' questions directly, and get onto the lists AI already cites.",
  },
  {
    q: "What should be included at $5,000 a month?",
    a: "At minimum: weekly tracking of your buyers' real questions across several AI assistants, technical fixes for AI crawler access, new or refreshed pages every month, off-site work to get you onto cited lists and directories, and a weekly report on what shipped and what changed.",
  },
];

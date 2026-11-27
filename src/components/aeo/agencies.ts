/* Data for /aeo/best-aeo-agencies. Every agency line comes from that agency's own site (checked Nov 26 2026).
   lists = how many of the 54 "best AEO/GEO agency" lists we read in Nov 2026 name them. */

export type Agency = {
  name: string;
  url: string;
  lists: number;
  bestFor: string;
  does: string;
  serves: string;
  pricing: string;
  based: string;
  note: string;
};

export const LISTS_READ = 54;

export const AGENCIES: Agency[] = [
  {
    name: "First Page Sage",
    url: "https://firstpagesage.com/generative-engine-optimization/",
    lists: 22,
    bestFor: "List-driven GEO across many industries",
    does: "Gets companies recommended by AI chatbots by placing them on ranked list articles and databases, building site authority, managing reviews and publicizing achievements.",
    serves: "Growth-stage startups to category leaders in B2B SaaS, healthcare, fintech, manufacturing, cybersecurity, law, home services and ecommerce.",
    pricing: "Not public.",
    based: "Remote, works across the US.",
    note: "Publishes its own GEO research, including a GEO cost breakdown by service tier.",
  },
  {
    name: "iPullRank",
    url: "https://ipullrank.com/services/geo",
    lists: 16,
    bestFor: "Enterprise teams that want technical AI search",
    does: "Optimizes a brand's site, content and wider web presence to be retrieved and cited in AI search, using its Relevance Engineering method, with measurement tied to leads and revenue.",
    serves: "Enterprise and mid-market brands, in tiers from startups to Fortune 500s.",
    pricing: "Not public.",
    based: "Not stated on its site.",
    note: "Founder Mike King created the Relevance Engineering framework, and the agency publishes a free AI Search Manual.",
  },
  {
    name: "Omniscient Digital",
    url: "https://beomniscient.com/services/answer-engine-optimization/",
    lists: 15,
    bestFor: "B2B software tying AEO to pipeline",
    does: "Maps the questions buyers ask AI, targets the prompts that shape vendor shortlists, strengthens the third-party sources AI cites and measures results against pipeline.",
    serves: "B2B software companies.",
    pricing: "Full-service engagements start at $120,000 a year.",
    based: "Offices in Austin, New York, San Francisco, Chicago and Boston.",
    note: "Its co-founders came from growth and content roles at HubSpot and Shopify.",
  },
  {
    name: "NoGood",
    url: "https://nogood.io/answer-engine-optimization-aeo/",
    lists: 14,
    bestFor: "Startups to Fortune 100, backed by a tracking tool",
    does: "Combines strategy, earned media, technical fixes, content and brand authority work to raise how often a brand is cited in AI answers, tracked with the Goodie AI platform.",
    serves: "Startups, scaleups and Fortune 100 brands.",
    pricing: "Not public.",
    based: "New York (Soho), plus Miami and Dubai.",
    note: "Tracks results in Goodie AI, which Goodie's own site credits to NoGood founder Mostafa Elbermawy.",
  },
  {
    name: "Siege Media",
    url: "https://www.siegemedia.com/services/geo",
    lists: 14,
    bestFor: "Content-led GEO with digital PR",
    does: "Gets brands cited by AI through original research and digital PR, bottom-funnel content, Reddit, affiliate partnerships and frequent content refreshes.",
    serves: "SaaS, fintech, ecommerce, cybersecurity, education and travel brands ready for a 6+ month horizon.",
    pricing: "Not public.",
    based: "Offices in Austin, New York, Chicago and San Francisco.",
    note: "Founder Ross Hudgens wrote the book Generative Engine Optimization, published by Wiley.",
  },
  {
    name: "Graphite",
    url: "https://graphite.io/aeo",
    lists: 10,
    bestFor: "Research-driven AEO for tech brands",
    does: "Full-service AEO: prompt research, citation-ready content on and off site, sentiment work, technical AEO, citation tracking and Reddit strategy.",
    serves: "Tech and consumer brands. Named clients include Webflow, n8n, Hinge Health and MasterClass.",
    pricing: "Not public.",
    based: "Not stated on its site.",
    note: "Runs an in-house AI research team that publishes studies such as The State of Gen AI Report.",
  },
  {
    name: "Avenue Z",
    url: "https://avenuez.com/services/aeo-capabilities/",
    lists: 10,
    bestFor: "PR-led AEO for fintech and regulated brands",
    does: "Runs PR, content and technical optimization as one program to raise AI citations and prompt coverage, measured with its AIVx framework.",
    serves: "Trust-sensitive categories, especially fintech and financial services, plus SaaS, enterprise tech and consumer brands.",
    pricing: "Not public.",
    based: "Offices in New York, Miami and Orlando.",
    note: "Founder Jeffrey Herzog founded search agency iCrossing in 1998, which Hearst acquired in 2010.",
  },
  {
    name: "Animalz",
    url: "https://www.animalz.co/services/answer-engine-optimization",
    lists: 10,
    bestFor: "B2B SaaS content-led AEO",
    does: "AI visibility audits and strategy, refreshed and new content aimed at target prompts, outreach for mentions in highly cited sources, YouTube for AEO and reporting.",
    serves: "B2B SaaS brands.",
    pricing: "Not public.",
    based: "Remote. Started in New York in 2015.",
    note: "Offers to design and run clients' AirOps content workflows with its editors in the loop.",
  },
  {
    name: "WebFX",
    url: "https://www.webfx.com/seo/services/ai-search-optimization/",
    lists: 9,
    bestFor: "Published tiered pricing plus tracking software",
    does: "Audits how AI platforms see and cite a business, then runs ongoing AI search and SEO work with prompt tracking in its OmniSEO software.",
    serves: "Businesses in many industries, from small budgets to global enterprise.",
    pricing: "Starts at $3,000 a month on a six-month commitment, with published tiers up to $68,250 a month.",
    based: "Harrisburg, PA.",
    note: "Every AI SEO plan includes OmniSEO, which tracks brand visibility across 10+ AI platforms.",
  },
  {
    name: "RevenueZen",
    url: "https://revenuezen.com/services/generative-engine-optimization/",
    lists: 9,
    bestFor: "B2B teams that want month-to-month GEO",
    does: "Tracks how AI platforms mention a B2B brand, then improves it with original content, answer formatting and schema, digital PR and list placements, and conversion work on AI-referred visitors.",
    serves: "B2B companies, including SaaS, financial services, professional services and healthcare.",
    pricing: "Month to month, $3,000 to $10,000 a month, with enterprise above that.",
    based: "Portland, OR.",
    note: "Shares its SOPs and runs training so client teams can do the work themselves.",
  },
  {
    name: "BetterAnswer",
    url: "https://betteranswer.ai/",
    lists: 4,
    bestFor: "Dedicated AEO shop for ecommerce and SaaS",
    does: "A five-step program: audit AI visibility, write answer content, fix technical SEO and schema, build authority through links and mentions, then monitor.",
    serves: "Ecommerce, B2B and SaaS businesses, including small brands.",
    pricing: "Not public.",
    based: "Not stated on its site.",
    note: "Measures results with AnswerRank, a tracking tool it built.",
  },
];

/* Agencies we counted but did not profile. */
export const ALSO_COUNTED: { name: string; lists: number }[] = [{ name: "Omnius", lists: 9 }];

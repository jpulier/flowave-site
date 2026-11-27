"use client";

import { useEffect, useRef } from "react";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { AGENCIES, ALSO_COUNTED, LISTS_READ } from "./agencies";
import { startList } from "./listEngine";
import "../home/home.css";
import "./aeo.css";
import "./list.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function BestList() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return startList(rootRef.current);
  }, []);

  const counts = [...AGENCIES.map((a) => ({ name: a.name, lists: a.lists })), ...ALSO_COUNTED].sort(
    (a, b) => b.lists - a.lists,
  );
  const max = counts[0].lists;

  return (
    <div ref={rootRef} className={`fw aeo list ${bricolage.variable} ${geist.variable}`}>
      <div className="navwrap">
        <nav aria-label="Main">
          <a className="logo" href="/">flowave</a>
          <a className="l" href="/aeo">AEO</a>
          <a className="l" href="#counts">Who shows up</a>
          <a className="l" href="#agencies">The agencies</a>
          <a className="l" href="/aeo/cost">AEO cost</a>
          <a className="btn btn-aqua btn-sm" href="/aeo#scan">Free AI scan</a>
        </nav>
      </div>

      <header className="hero gut" id="top">
        <canvas id="listHero" aria-hidden="true" />
        <div className="max listHero">
          <h1>
            The best AEO agencies in 2026, <em>by what they&apos;re best for.</em>
          </h1>
          <p className="sub">
            We read {LISTS_READ} &ldquo;best AEO agency&rdquo; lists published this year, counted which agencies they
            name, then checked every agency&apos;s own site for what they do and what they charge.
          </p>
          <p className="byline">
            Published by FloWave. Updated November 27, 2026. FloWave is an AEO agency too, and we say where we fit
            below.
          </p>
        </div>
      </header>

      <section className="sec gut" id="short">
        <div className="max">
          <h2>The short answer.</h2>
          <div className="picks">
            {AGENCIES.map((a) => (
              <a className="pick reveal" key={a.name} href={`#${slug(a.name)}`}>
                <span className="pn">{a.name}</span>
                <span className="pb">{a.bestFor}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sec gut" id="counts" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max countsGrid">
          <div>
            <h2>Who shows up most.</h2>
            <p className="lead">
              Most &ldquo;best AEO agency&rdquo; lists are written by an agency that ranks itself first, and many
              others are paid placements. So we counted across all of them. These are the agencies named on the most
              lists, out of {LISTS_READ}.
            </p>
          </div>
          <ol className="bars" aria-label={`Number of lists naming each agency, out of ${LISTS_READ}`}>
            {counts.map((c) => (
              <li key={c.name} title={`${c.name}: named on ${c.lists} of ${LISTS_READ} lists`}>
                <span className="bn">{c.name}</span>
                <span className="track">
                  <span className="bar" style={{ ["--v" as string]: c.lists / max }} />
                </span>
                <span className="bv">{c.lists}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec gut" id="agencies" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>The agencies.</h2>
          <div className="cards">
            {AGENCIES.map((a, i) => (
              <article className="card reveal" id={slug(a.name)} key={a.name}>
                <div className="cardTop">
                  <span className="rank">{i + 1}</span>
                  <div>
                    <h3>{a.name}</h3>
                    <p className="bf">Best for: {a.bestFor}</p>
                  </div>
                </div>
                <p>{a.does}</p>
                <dl>
                  <div>
                    <dt>Who it serves</dt>
                    <dd>{a.serves}</dd>
                  </div>
                  <div>
                    <dt>Pricing</dt>
                    <dd>{a.pricing}</dd>
                  </div>
                  <div>
                    <dt>Based</dt>
                    <dd>{a.based}</dd>
                  </div>
                  <div>
                    <dt>Worth knowing</dt>
                    <dd>{a.note}</dd>
                  </div>
                  <div>
                    <dt>Named on</dt>
                    <dd>
                      {a.lists} of {LISTS_READ} lists
                    </dd>
                  </div>
                </dl>
                <a className="go" href={a.url} target="_blank" rel="noopener">
                  {a.name}&apos;s AEO page
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec gut us" id="flowave" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max usGrid">
          <div>
            <h2>Where FloWave fits.</h2>
            <p className="lead">This is us, so read it with that in mind.</p>
          </div>
          <div className="card usCard reveal">
            <h3>FloWave</h3>
            <p className="bf">Best for: AEO that has to turn into leads</p>
            <p>
              We come from performance media and lead gen, so we track calls, sign-ups and signed customers next to
              how often AI names you. Every week we scan seven AI assistants on your buyers&apos; questions, fix what
              blocks AI from reading your site, write the pages AI quotes and get you onto the lists it trusts. Agents
              run the scans and the outreach drafts every day.
            </p>
            <dl>
              <div>
                <dt>Pricing</dt>
                <dd>Starts at $5,000 a month, after a free AI visibility scan.</dd>
              </div>
              <div>
                <dt>Based</dt>
                <dd>New York.</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>Small team. You work with the founder.</dd>
              </div>
            </dl>
            <a className="btn btn-aqua" href="/aeo#scan">Get a free AI scan</a>
          </div>
        </div>
      </section>

      <section className="sec gut" id="choose" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>How to pick one.</h2>
          <div className="steps5">
            {[
              ["Ask what they track, and how often.", "You want your buyers' real questions checked on several assistants every week, not a one-time audit."],
              ["Ask if they check AI crawler access.", "Many sites block GPTBot, ClaudeBot or CCBot through robots.txt or a firewall without knowing it. Fixing that is step one."],
              ["Ask how they measure leads.", "Mentions are a means. Ask how they count calls, sign-ups or pipeline that came from AI answers."],
              ["Walk away from guarantees.", "Nobody controls what an AI assistant says. Agencies can promise the work and the reporting, not the answer."],
              ["Compare real prices.", "Of the agencies above, three publish prices: from $3,000 a month (WebFX, RevenueZen) to $120,000 a year (Omniscient Digital)."],
            ].map(([t, d], i) => (
              <div className="s5 reveal" key={t}>
                <span className="rank">{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec gut" id="method" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max method">
          <h2>How we made this.</h2>
          <p>
            In November 2026 we searched seven buyer questions, including &ldquo;best AEO agency&rdquo;, &ldquo;best
            GEO agency&rdquo;, &ldquo;best AI search agency for small business&rdquo; and &ldquo;best AEO agency for
            law firms&rdquo;, and collected 69 list and directory pages. We read the {LISTS_READ} lists that named
            agencies in full and counted how many named each agency. Each list counts once per agency.
          </p>
          <p>
            The order above follows that count. It shows who the web, and so AI assistants, already see most. It is
            not a quality ranking. For each agency we read its own website for what it does, who it serves, pricing
            and location, and left out anything we couldn&apos;t confirm there. Nobody paid to be on this page. If
            something here is wrong, email jake@flowave.co and we&apos;ll fix it.
          </p>
        </div>
      </section>

      <section className="sec gut close" id="scan" style={{ borderTop: "1px solid var(--line)" }}>
        <canvas id="closeWave" aria-hidden="true" />
        <div className="max closeOne">
          <h2>See where you stand.</h2>
          <p className="lead">
            We&apos;ll scan how seven AI assistants answer your buyers&apos; questions and show you who they name
            instead, free.
          </p>
          <div className="ctas">
            <a className="btn btn-aqua" href="/aeo#scan">Get a free AI scan</a>
            <a className="btn btn-line" href="/aeo">How FloWave does AEO</a>
          </div>
        </div>
      </section>

      <footer className="gut">
        <div className="max">
          <span>© 2026 FloWave. Lead gen and AEO.</span>
          <span>
            <a href="/aeo">AEO</a> · jake@flowave.co
          </span>
        </div>
      </footer>
    </div>
  );
}

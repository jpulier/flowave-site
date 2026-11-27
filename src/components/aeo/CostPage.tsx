"use client";

import { useEffect, useRef } from "react";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { startList } from "./listEngine";
import { COST_FAQ, PRICES } from "./cost";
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

export default function CostPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return startList(rootRef.current);
  }, []);

  return (
    <div ref={rootRef} className={`fw aeo list ${bricolage.variable} ${geist.variable}`}>
      <div className="navwrap">
        <nav aria-label="Main">
          <a className="logo" href="/">flowave</a>
          <a className="l" href="/aeo">AEO</a>
          <a className="l" href="/aeo/best-aeo-agencies">Best AEO agencies</a>
          <a className="btn btn-aqua btn-sm" href="/aeo#scan">Free AI scan</a>
        </nav>
      </div>

      <header className="hero gut" id="top">
        <canvas id="listHero" aria-hidden="true" />
        <div className="max listHero">
          <h1>
            How much does AEO cost <em>in 2026?</em>
          </h1>
          <p className="sub">
            Agencies that publish prices start at $3,000 to $5,000 a month. Bigger full-service programs run $10,000 a
            month and up. Doing it yourself with a tracking tool costs $0 to $399 a month.
          </p>
          <p className="byline">
            Published by FloWave. Updated November 27, 2026. Prices come from each company&apos;s own website. FloWave
            sells AEO, and our price is in the table.
          </p>
        </div>
      </header>

      <section className="sec gut" id="prices">
        <div className="max">
          <h2>What agencies charge.</h2>
          <p className="lead">
            We checked the 11 agencies named most often on &ldquo;best AEO agency&rdquo; lists. Three publish prices.
            Here they are, with ours.
          </p>
          <div className="cards">
            {PRICES.map((p) => (
              <article className={`card reveal${p.us ? " usCard" : ""}`} key={p.name}>
                <div className="cardTop">
                  <div>
                    <h3>{p.name}</h3>
                    <p className="bf">{p.from}</p>
                  </div>
                </div>
                <dl>
                  <div>
                    <dt>Terms</dt>
                    <dd>{p.terms}</dd>
                  </div>
                  <div>
                    <dt>Range</dt>
                    <dd>{p.range}</dd>
                  </div>
                </dl>
                <a className="go" href={p.source} target={p.us ? undefined : "_blank"} rel={p.us ? undefined : "noopener"}>
                  {p.us ? "How FloWave does AEO" : `${p.name}'s pricing`}
                </a>
              </article>
            ))}
          </div>
          <p className="lead">
            The other eight (First Page Sage, iPullRank, NoGood, Siege Media, Graphite, Avenue Z, Animalz and
            BetterAnswer) don&apos;t publish prices. Expect a sales call. See them all in{" "}
            <a href="/aeo/best-aeo-agencies" style={{ color: "var(--aqua)" }}>
              the best AEO agencies in 2026
            </a>
            .
          </p>
        </div>
      </section>

      <section className="sec gut" id="drivers" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>What moves the price.</h2>
          <div className="steps5">
            {[
              ["How many questions get tracked.", "Tracking 25 buyer questions on a few assistants is a different job from tracking 500 across seven, every week."],
              ["How much gets written.", "New pages, comparisons and refreshes are usually the biggest line. Two pages a month and twenty are different budgets."],
              ["Off-site work.", "Getting onto the lists, directories, press and podcasts AI cites takes outreach and PR, and it's often what moves answers fastest."],
              ["Technical fixes.", "Unblocking AI crawlers, fixing canonicals and indexing. Often a one-time job, sometimes a week of work."],
              ["Commitment.", "Some agencies ask for six months up front, others go month to month. Read the terms next to the price."],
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

      <section className="sec gut" id="diy" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max countsGrid">
          <div>
            <h2>Doing it yourself.</h2>
            <p className="lead">
              A tracking tool shows where AI names you. It doesn&apos;t do the fixes, the pages or the outreach, but
              it&apos;s where to start. Visibled, the tool we use for client scans, publishes these plans.
            </p>
          </div>
          <ol className="bars" aria-label="Visibled plan prices, dollars a month">
            {[
              ["Free", 0, "50 prompts, 1 brand, weekly scans"],
              ["Starter", 49, "100 prompts, daily scans"],
              ["Growth", 149, "250 prompts, 3 brands"],
              ["Scale", 399, "500 prompts, 10 brands"],
            ].map(([n, v, d]) => (
              <li key={n as string} title={`${n}: $${v} a month. ${d}`}>
                <span className="bn">{n}</span>
                <span className="track">
                  <span className="bar" style={{ ["--v" as string]: Math.max(0.015, (v as number) / 399) }} />
                </span>
                <span className="bv">${v}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec gut" id="faq" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max faqGrid">
          <div>
            <h2>Cost questions.</h2>
          </div>
          <div className="faqs">
            {COST_FAQ.map((f) => (
              <details key={f.q}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec gut close" id="scan" style={{ borderTop: "1px solid var(--line)" }}>
        <canvas id="closeWave" aria-hidden="true" />
        <div className="max closeOne">
          <h2>Start with a free scan.</h2>
          <p className="lead">
            Before you spend anything, see how seven AI assistants answer your buyers&apos; questions and who they
            name instead of you.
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

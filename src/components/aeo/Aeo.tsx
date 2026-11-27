"use client";

import { useEffect, useRef } from "react";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { startAeo } from "./engine";
import { FAQ } from "./faq";
import "../home/home.css";
import "./aeo.css";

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

export default function Aeo() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return startAeo(rootRef.current);
  }, []);

  return (
    <div ref={rootRef} className={`fw aeo ${bricolage.variable} ${geist.variable}`}>
      <div className="navwrap">
        <nav aria-label="Main">
          <a className="logo" href="/">flowave</a>
          <a className="l" href="#how">How it works</a>
          <a className="l" href="#why">Why us</a>
          <a className="l" href="#faq">FAQ</a>
          <a className="btn btn-aqua btn-sm" href="#scan">Free AI scan</a>
        </nav>
      </div>

      <header className="hero gut" id="top">
        <canvas id="aeoHero" aria-hidden="true" />
        <div className="max heroGrid">
          <div className="heroCopy">
            <h1>
              Get recommended when buyers <em>ask AI.</em>
            </h1>
            <p className="sub">
              FloWave gets your brand named in ChatGPT, Claude, Perplexity and Google AI answers, and turns those
              answers into leads.
            </p>
            <div className="ctas">
              <a className="btn btn-aqua" href="#scan">Get a free AI scan</a>
              <a className="btn btn-line" href="#how">How it works</a>
            </div>
          </div>
          <div className="chat" aria-hidden="true">
            <p className="who" id="chatWho">Asked ChatGPT</p>
            <p className="ask"><span id="chatAsk" /><i className="caret" /></p>
            <div className="ans" id="chatAns" />
          </div>
        </div>
      </header>

      <section className="sec gut thesis" id="shift">
        <div className="max">
          <p className="big">
            Your buyers stopped searching. <em>They ask.</em>
          </p>
          <p className="lead">
            When someone asks AI for the best option, it names three or four brands and moves on. If you are not one
            of them, you are not in the running. AEO is the work of becoming one of them.
          </p>
        </div>
      </section>

      <section className="sec gut" id="how" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>How we get you named.</h2>
        </div>
        <div className="max steps">
          <div className="step">
            <div className="viz">
              <canvas data-aeo="scan" aria-hidden="true" />
            </div>
            <div>
              <h3>See what AI says about you.</h3>
              <p>Every week we ask seven AI assistants the questions your buyers ask. You see who gets named, who gets cited and where you stand against each competitor.</p>
            </div>
          </div>
          <div className="step">
            <div className="viz">
              <canvas data-aeo="fix" aria-hidden="true" />
            </div>
            <div>
              <h3>Let AI read your site.</h3>
              <p>Many sites block AI crawlers without knowing it. We fix robots rules, firewalls, canonicals, indexing and thin pages so every assistant can read what you do.</p>
            </div>
          </div>
          <div className="step">
            <div className="viz">
              <canvas data-aeo="build" aria-hidden="true" />
            </div>
            <div>
              <h3>Write the pages AI quotes.</h3>
              <p>Direct answers, comparisons, best-of lists and case studies, built from your real work and your customers&apos; words. Pages written to be lifted straight into an answer.</p>
            </div>
          </div>
          <div className="step">
            <div className="viz">
              <canvas data-aeo="earn" aria-hidden="true" />
            </div>
            <div>
              <h3>Get named where AI looks.</h3>
              <p>AI trusts what other sites say about you. We get you onto the lists, directories, trade press and podcasts that assistants already cite for your category.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec gut" id="why" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>
            Mentions are nice.
            <br />
            Leads pay.
          </h2>
          <div className="whys">
            <div className="why">
              <canvas data-mini="leads" aria-hidden="true" />
              <h3>Built by a lead gen team.</h3>
              <p>We buy media and sell leads for a living. We count calls, sign-ups and signed customers, not just how often a chatbot says your name.</p>
            </div>
            <div className="why">
              <canvas data-mini="agents" aria-hidden="true" />
              <h3>Agents do the grunt work.</h3>
              <p>Our agents run the scans, find the lists you are missing and draft the outreach every day. People set the strategy and the taste.</p>
            </div>
            <div className="why">
              <canvas data-mini="weekly" aria-hidden="true" />
              <h3>You see it every week.</h3>
              <p>A weekly scan, a short report on what shipped and what moved, and a review every two weeks. No guessing what you are paying for.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec gut" id="faq" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max faqGrid">
          <div>
            <h2>Questions, answered.</h2>
            <p className="lead">
              Straight answers about AEO and how we work. Updated November 2026. Comparing agencies? See{" "}
              <a href="/aeo/best-aeo-agencies" style={{ color: "var(--aqua)" }}>
                the best AEO agencies in 2026
              </a>{" "}
              and{" "}
              <a href="/aeo/cost" style={{ color: "var(--aqua)" }}>
                what AEO costs
              </a>
              .
            </p>
          </div>
          <div className="faqs">
            {FAQ.map((f) => (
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
        <div className="max">
          <div>
            <h2>See what AI says about you.</h2>
            <p className="lead">
              Tell us your website. We&apos;ll scan how seven AI assistants answer your buyers&apos; questions and send
              you what we find, free.
            </p>
          </div>
          <form id="form" noValidate>
            <div className="two">
              <label htmlFor="fName">
                Name
                <input id="fName" autoComplete="name" />
              </label>
              <label htmlFor="fEmail">
                Work email
                <input id="fEmail" type="email" autoComplete="email" />
              </label>
            </div>
            <label htmlFor="fSite">
              Website
              <input id="fSite" type="url" inputMode="url" placeholder="yourcompany.com" autoComplete="url" />
            </label>
            <label htmlFor="fHeard">
              How did you hear about us?
              <select id="fHeard" defaultValue="">
                <option value="" disabled>Choose one</option>
                <option>ChatGPT</option>
                <option>Claude</option>
                <option>Perplexity</option>
                <option>Google or Google AI</option>
                <option>Gemini</option>
                <option>A list or article</option>
                <option>A podcast</option>
                <option>A referral</option>
                <option>Other</option>
              </select>
            </label>
            <button className="btn btn-aqua" type="submit" style={{ justifyContent: "center", marginTop: 4 }}>
              Get my free scan
            </button>
            <p className="note" id="note" role="status" />
          </form>
        </div>
      </section>

      <footer className="gut">
        <div className="max">
          <span>© 2026 FloWave. Lead gen and AEO.</span>
          <span>
            <a href="/">flowave.co</a> · jake@flowave.co
          </span>
        </div>
      </footer>
    </div>
  );
}

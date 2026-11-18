"use client";

import { useEffect, useRef } from "react";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { startHome } from "./engine";
import "./home.css";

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

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return startHome(rootRef.current);
  }, []);

  return (
    <div ref={rootRef} className={`fw ${bricolage.variable} ${geist.variable}`}>
      <div className="navwrap">
        <nav aria-label="Main">
          <a className="logo" href="#top">flowave</a>
          <a className="l" href="#thesis">Company</a>
          <a className="l" href="#loop">Technology</a>
          <a className="l" href="#verticals">Verticals</a>
          <a className="btn btn-aqua btn-sm" href="#start">Partner with us</a>
        </nav>
      </div>

      <header className="hero gut" id="top">
        <canvas id="hero" aria-hidden="true" />
        <div className="max">
          <h1>flowave</h1>
          <div className="slot" id="slot" />
          <p className="sub">
            Every dollar of ad spend, turned into customers{" "}
            <span>ready to buy, the second they raise their hand.</span>
          </p>
          <div className="ctas">
            <a className="btn btn-aqua" href="#start">Start scaling</a>
            <a className="btn btn-line" href="#loop">See the technology</a>
          </div>
        </div>
      </header>

      <section className="sec gut thesis" id="thesis">
        <div className="max">
          <p className="big">
            We don&apos;t run ads. We run a data company that <em>buys attention.</em>
          </p>
          <p className="lead">
            Every click, call and closed customer feeds the agents behind our funnels. They learn what turns
            attention into qualified revenue, so every dollar we spend makes the next one smarter.
          </p>
          <div className="pillars">
            <div>
              <h3>Capture</h3>
              <p>We buy attention across every channel that matters and own the funnel it lands in.</p>
            </div>
            <div>
              <h3>Convert</h3>
              <p>Agents qualify and route each person to the right buyer while their intent is still hot.</p>
            </div>
            <div>
              <h3>Compound</h3>
              <p>Outcomes flow back into the system. It gets sharper with every dollar.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec gut" id="loop" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>A loop that learns with every dollar.</h2>
        </div>
        <div className="max loop">
          <div className="ringcol">
            <svg
              id="ring"
              viewBox="-60 -40 560 520"
              role="img"
              aria-label="The FloWave loop: Capture, Qualify, Route, Learn, then back to Capture."
            >
              <defs>
                <linearGradient id="arcg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4FE3CF" />
                  <stop offset="1" stopColor="#ABA4FF" />
                </linearGradient>
                <radialGradient id="glow">
                  <stop offset="0" stopColor="rgba(79,227,207,.14)" />
                  <stop offset="1" stopColor="rgba(79,227,207,0)" />
                </radialGradient>
              </defs>
              <circle cx="220" cy="220" r="215" fill="url(#glow)" />
              <circle cx="220" cy="220" r="170" fill="none" stroke="rgba(180,200,215,.12)" strokeWidth="1.5" />
              <circle
                id="arc"
                cx="220"
                cy="220"
                r="170"
                fill="none"
                stroke="url(#arcg)"
                strokeWidth="3"
                strokeLinecap="round"
                transform="rotate(-90 220 220)"
              />
              <g id="orbit" />
              <g id="stations" />
              <text id="cName" x="220" y="238" textAnchor="middle">
                Capture
              </text>
            </svg>
          </div>
          <div className="panels">
            <div className="panel">
              <h3>Capture attention worth paying for.</h3>
              <p>
                People make the first version of every ad. Agents turn winners into hundreds of variations and test
                them across Meta, YouTube, streaming TV and search.
              </p>
            </div>
            <div className="panel">
              <h3>Qualify before anyone pays.</h3>
              <p>
                Every caller and form is checked against the buyer&apos;s rules in real time. Consent is logged and
                every answer stays tied to the ad that earned it.
              </p>
            </div>
            <div className="panel">
              <h3>Route in under a second.</h3>
              <p>
                Qualified callers transfer live. Leads post straight into the buyer&apos;s CRM, with full attribution
                down to the creative.
              </p>
            </div>
            <div className="panel">
              <h3>Learn from every outcome.</h3>
              <p>
                Signed cases and funded loans flow back to the ad platforms. Spend moves to what closes, not what
                clicks, and the loop turns again.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec gut" id="agents" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>
            Agents run the funnel.
            <br />
            People set the taste.
          </h2>
          <div className="agents" id="agentList" />
        </div>
      </section>

      <section className="sec gut" id="verticals" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="max">
          <h2>Where we play.</h2>
          <div className="verts">
            <article className="vert">
              <canvas data-wave="pi" aria-hidden="true" />
              <h3>Personal injury</h3>
              <p>People hurt in an accident who want a lawyer, delivered live to firms taking cases in their state.</p>
              <ul className="quals">
                <li>Accident in the last 2 years</li>
                <li>Not at fault</li>
                <li>Seen by a doctor</li>
                <li>No lawyer yet</li>
              </ul>
            </article>
            <article className="vert fin">
              <canvas data-wave="fin" aria-hidden="true" />
              <h3>Consumer finance</h3>
              <p>
                People actively looking for debt relief or a loan, matched to the lenders and settlement firms that
                serve them.
              </p>
              <ul className="quals">
                <li>Looking for relief or a loan</li>
                <li>Amount that fits the program</li>
                <li>Income confirmed</li>
                <li>In a state served</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="sec gut close" id="start" style={{ borderTop: "1px solid var(--line)" }}>
        <canvas id="closeWave" aria-hidden="true" />
        <div className="max">
          <div>
            <h2>Ready to flow?</h2>
            <p className="lead">
              Tell us your vertical and the volume you need. We&apos;ll come back with a plan and get qualified
              customers flowing.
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
            <label htmlFor="fCompany">
              Company
              <input id="fCompany" autoComplete="organization" />
            </label>
            <div className="two">
              <label htmlFor="fVertical">
                Vertical
                <select id="fVertical">
                  <option>Personal injury</option>
                  <option>Consumer finance</option>
                  <option>Other</option>
                </select>
              </label>
              <label htmlFor="fVolume">
                Monthly volume
                <select id="fVolume">
                  <option>Under 100</option>
                  <option>100 to 500</option>
                  <option>500 to 2,000</option>
                  <option>2,000+</option>
                </select>
              </label>
            </div>
            <button className="btn btn-aqua" type="submit" style={{ justifyContent: "center", marginTop: 4 }}>
              Become a partner
            </button>
            <p className="note" id="note" role="status" />
          </form>
        </div>
      </section>

      <footer className="gut">
        <div className="max">
          <span>© 2026 FloWave</span>
          <span>jake@flowave.co</span>
        </div>
      </footer>
    </div>
  );
}

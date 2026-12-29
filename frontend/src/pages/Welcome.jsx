import React from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import landingBackground from "../assets/Gemini_Generated_Image_0ded6a5dac4b9b36.webp";

const highlights = [
  { number: "01", title: "Freshness intelligence", text: "Understand produce quality through image-based AI inspection." },
  { number: "02", title: "Market price insights", text: "Explore district-aware produce price intelligence across Sri Lanka." },
  { number: "03", title: "From farm to market", text: "Bring quality assessment and market decisions into one workflow." },
];

export default function Welcome() {
  return (
    <main className="editorial-landing">
      <section className="editorial-hero" style={{ "--landing-image": `url(${landingBackground})` }}>
        <header className="editorial-nav">
          <Link to="/" className="editorial-brand" aria-label="Produce Ledger home">
            <Logo />
          </Link>
          <nav className="editorial-links" aria-label="Main navigation">
            <a href="#about">ABOUT</a>
            <Link to="/dashboard">DASHBOARD</Link>
            <a href="#intelligence">INTELLIGENCE</a>
            <a href="#about">OUR PURPOSE</a>
          </nav>
          <div className="editorial-nav-actions">
            <Link to="/login" className="editorial-signin">SIGN IN</Link>
            <Link to="/dashboard" className="editorial-explore">EXPLORE <span>↗</span></Link>
          </div>
          <Link to="/dashboard" className="editorial-mobile-explore">EXPLORE ↗</Link>
        </header>

        <div className="editorial-hero-content">
          <div className="editorial-kicker"><i /> SRI LANKA · FROM FARM TO MARKET <i /></div>
          <div className="editorial-emblem" aria-hidden="true">
            <svg viewBox="0 0 64 64" role="img"><path d="M32 5 52 16v22L32 59 12 38V16L32 5Z"/><path d="M32 15c-9 0-15 7-15 16 0 10 7 17 15 20 8-3 15-10 15-20 0-9-6-16-15-16Z"/><path d="M32 22v22M24 29h16M24 36h16"/></svg>
          </div>
          <h1>Produce <em>Ledger</em></h1>
          <p className="editorial-motto">Intelligence for every harvest.</p>
          <p className="editorial-description">A smarter way to understand freshness, discover market prices, and make confident produce decisions.</p>
          <div className="editorial-cta-row">
            <Link to="/dashboard" className="editorial-primary">EXPLORE DASHBOARD <span>→</span></Link>
            <a href="#about" className="editorial-secondary"><span className="play-mark">▶</span> DISCOVER THE PLATFORM</a>
          </div>
        </div>

        <div className="editorial-side-note">SCROLL TO EXPLORE <span>│</span></div>
        <div className="editorial-corner editorial-corner-left">PL · 2026 <b>✦</b> SRI LANKA</div>
        <div className="editorial-footer-line">
          <span>SMART PRODUCE INTELLIGENCE</span><i /><span>01 — 03</span>
        </div>
      </section>

      <section className="editorial-about" id="about">
        <div className="editorial-section-heading">
          <span className="editorial-section-kicker">A CLEARER VIEW OF EVERY HARVEST</span>
          <h2>Know your produce.<br /><em>Make smarter decisions.</em></h2>
          <p>Explore the Produce Ledger dashboard freely. Sign in only when you choose to use an AI-powered workflow.</p>
          <Link to="/dashboard" className="editorial-text-link">VISIT THE DASHBOARD <span>↗</span></Link>
        </div>
        <div className="editorial-highlights" id="intelligence">
          {highlights.map((item) => (
            <article className="editorial-highlight" key={item.number}>
              <span className="editorial-highlight-number">{item.number}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <span className="editorial-highlight-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

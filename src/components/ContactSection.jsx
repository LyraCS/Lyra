import { useState } from "react";
import { CONTACT, PROFILE } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import contactBg from "../assets/p4/contact-bg.webp";
import decoFlowerRgb from "../assets/p4/deco-flower-rgb.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";

export default function ContactSection() {
  const [headingRef, revealed] = useRevealOnScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="contact-section" aria-labelledby="contact-heading">
        <img
          src={contactBg}
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          loading="lazy"
          className="section-bg-art section-bg-art--dark"
        />
        <span className="p4-watermark p4-watermark--dark" aria-hidden="true">
          Contact
        </span>
        <img
          src={decoFlowerRgb}
          alt=""
          aria-hidden="true"
          width="220"
          height="220"
          loading="lazy"
          className="contact__flower-rgb p4-flower p4-flower--cw-slow"
        />
        <img
          src={decoFlowerAmber}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          loading="lazy"
          className="contact__flower-amber p4-flower p4-flower--ccw-fast"
        />

        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow section-eyebrow--dark">Ch.05 // Contact</span>
              <h2
                ref={headingRef}
                id="contact-heading"
                className="section-title glitch-heading"
                data-revealed={revealed ? "true" : "false"}
              >
                Direct Channels
              </h2>
            </div>
            <button
              type="button"
              className={`btn btn--yellow${copied ? " btn--confirm" : ""}`}
              onClick={handleCopyEmail}
            >
              <span className="icon-swap" data-active={copied ? "b" : "a"} aria-hidden="true">
                <svg className="icon-swap__a" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <svg className="icon-swap__b" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span>{copied ? "Email Copied" : "Copy Email Address"}</span>
            </button>
          </div>

          <div className="contact-grid">
            {CONTACT.channels.map((channel) => (
              <article key={channel.id} className="contact-card">
                <div>
                  <span className="contact-card__label">{channel.label}</span>
                  <p className="contact-card__value">{channel.value}</p>
                </div>
                <a
                  href={channel.href}
                  target={channel.id === "email" ? undefined : "_blank"}
                  rel={channel.id === "email" ? undefined : "noreferrer"}
                  className="btn btn--yellow"
                >
                  {channel.actionLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>
            {PROFILE.name} ({PROFILE.location})
          </span>
          <span className="site-footer__credit">
            Persona 4 aesthetic tribute inspired by ATLUS / SEGA. Personal non-commercial
            portfolio.
          </span>
        </div>
      </footer>
    </>
  );
}

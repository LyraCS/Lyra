import { useState } from "react";
import { EXPERIENCE, PROFILE } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import aboutBg from "../assets/p4/about-bg.webp";
import decoFlowerRgb from "../assets/p4/deco-flower-rgb.svg";
import decoFlowerInk from "../assets/p4/deco-flower-ink.svg";

export default function AboutSection() {
  const [headingRef, revealed] = useRevealOnScroll();
  const [openNo, setOpenNo] = useState(EXPERIENCE[0].no);

  return (
    <>
      <section id="about" className="about-section" aria-labelledby="about-heading">
        <img
          src={aboutBg}
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          loading="lazy"
          className="section-bg-art section-bg-art--yellow"
        />
        <img
          src={decoFlowerRgb}
          alt=""
          aria-hidden="true"
          width="220"
          height="220"
          loading="lazy"
          className="about__flower-rgb p4-flower p4-flower--ccw-slow"
        />
        <img
          src={decoFlowerInk}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          loading="lazy"
          className="about__flower-ink p4-flower p4-flower--ccw-fast"
        />
        <span className="p4-watermark" aria-hidden="true">
          About
        </span>

        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Ch.03 // Profile &amp; Log</span>
              <h2
                ref={headingRef}
                id="about-heading"
                className="section-title glitch-heading"
                data-revealed={revealed ? "true" : "false"}
              >
                <span className="p4-headline-strip">About &amp; Credentials</span>
              </h2>
            </div>
          </div>

          <div className="about-grid">
            <div>
              <p style={{ marginTop: 0 }}>{PROFILE.summary}</p>
              <p>
                <span className="p4-cyan-underline">
                  Visual hierarchy, interaction design, and clean architecture
                </span>{" "}
                guide every build. {PROFILE.approach}
              </p>

              <div className="quote-box">
                <blockquote>&ldquo;{PROFILE.quote}&rdquo;</blockquote>
                <p style={{ margin: 0, fontWeight: 700, fontSize: "0.9rem" }}>
                  {PROFILE.moniker} ({PROFILE.location})
                </p>
              </div>
            </div>

            <div className="exp-list" aria-label="Experience and education timeline">
              {EXPERIENCE.map((entry) => {
                const isOpen = openNo === entry.no;
                const panelId = `exp-panel-${entry.no}`;
                return (
                  <article key={entry.no} className="exp-card">
                    <button
                      type="button"
                      className="exp-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenNo(isOpen ? "" : entry.no)}
                    >
                      <span>
                        <span>
                          {entry.no}. {entry.name}
                        </span>
                        <span className="exp-trigger__meta">
                          {entry.period} ({entry.status})
                        </span>
                      </span>
                      <span className="exp-trigger__action" aria-hidden="true">
                        <span>{isOpen ? "Hide" : "Open"}</span>
                        <span className="icon-swap" data-active={isOpen ? "b" : "a"}>
                          <svg className="icon-swap__a" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M8 3v10M3 8h10" />
                          </svg>
                          <svg className="icon-swap__b" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M3 8h10" />
                          </svg>
                        </span>
                      </span>
                    </button>

                    <div id={panelId} className="exp-collapse" data-open={isOpen ? "true" : "false"} aria-hidden={!isOpen}>
                      <div className="exp-collapse__inner">
                        <div className="exp-body">
                          <p style={{ marginTop: "0.85rem" }}>{entry.overview}</p>
                          <ul style={{ paddingLeft: "1.2rem", marginBottom: 0 }}>
                            {entry.highlights.map((item) => (
                              <li key={item} style={{ marginBottom: "0.35rem" }}>
                                {item}
                              </li>
                            ))}
                          </ul>
                          {entry.documents?.length > 0 && (
                            <div className="exp-docs" aria-label={`${entry.name} certificates`}>
                              {entry.documents.map((doc) => (
                                <a
                                  key={doc.label}
                                  href={doc.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="exp-doc-link"
                                >
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                  </svg>
                                  <span>{doc.label}</span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <div className="scanline-band" aria-hidden="true" />
    </>
  );
}

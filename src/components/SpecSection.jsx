import { PROFILE_SPEC } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import specBg from "../assets/p4/spec-bg.webp";
import decoFlowerInk from "../assets/p4/deco-flower-ink.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";

export default function SpecSection() {
  const [headingRef, revealed] = useRevealOnScroll();

  return (
    <>
      <section id="spec" className="spec-section" aria-labelledby="spec-heading">
        <img
          src={specBg}
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          loading="lazy"
          className="section-bg-art section-bg-art--spec"
        />
        <span className="p4-watermark" aria-hidden="true">
          Spec
        </span>
        <img
          src={decoFlowerAmber}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          loading="lazy"
          className="spec__flower-amber p4-flower p4-flower--cw-fast"
        />
        <img
          src={decoFlowerInk}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          loading="lazy"
          className="spec__flower-ink p4-flower p4-flower--ccw-slow"
        />

        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Ch.04 // Profile Spec</span>
              <h2
                ref={headingRef}
                id="spec-heading"
                className="section-title glitch-heading"
                data-revealed={revealed ? "true" : "false"}
              >
                <span className="p4-headline-strip">Profile Spec</span>
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: "44ch", color: "var(--color-text-ink)" }}>
              Quick-reference summary of education, certifications, core stack, and contact
              channels.
            </p>
          </div>

          <dl className="spec-table">
            {PROFILE_SPEC.map((row) => (
              <div key={row.key} className="spec-row">
                <dt className="spec-key">{row.key}</dt>
                <dd className="spec-val">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={row.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      className="spec-link"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <div className="scanline-band" aria-hidden="true" />
    </>
  );
}

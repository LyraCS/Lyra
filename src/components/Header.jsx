import { useEffect, useRef, useState } from "react";
import { CONTACT, NAV_ITEMS, PROFILE, PROFILE_SPEC } from "../data/portfolio";
import brandMark from "../assets/p4/brand-mark.svg";
import drawerBgPattern from "../assets/p4/drawer-bg-pattern.svg";
import decoFlowerRgb from "../assets/p4/deco-flower-rgb.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";

const SMPTE_COLORS = ["#fff300", "#00deff", "#00e676", "#ff1e56", "#ffc000", "#ffffff"];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [clipOrigin, setClipOrigin] = useState({ cx: "92%", cy: "34px" });
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  const openDrawer = () => {
    const rect = toggleRef.current?.getBoundingClientRect();
    if (rect) {
      setClipOrigin({
        cx: `${Math.round(rect.left + rect.width / 2)}px`,
        cy: `${Math.round(rect.top + rect.height / 2)}px`
      });
    }
    setClosing(false);
    setMenuOpen(true);
  };

  const closeDrawer = (restoreFocus = true) => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setMenuOpen(false);
      setClosing(false);
      if (restoreFocus) toggleRef.current?.focus();
      return;
    }

    setClosing(true);
    window.setTimeout(() => {
      setMenuOpen(false);
      setClosing(false);
      if (restoreFocus) toggleRef.current?.focus();
    }, 260);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeDrawer(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="brand-link">
            <img
              src={brandMark}
              alt=""
              aria-hidden="true"
              width="36"
              height="36"
              className="brand-mark-svg"
            />
            <span className="smpte-bars" aria-hidden="true">
              {SMPTE_COLORS.map((hex) => (
                <span key={hex} style={{ backgroundColor: hex }} />
              ))}
            </span>
            <span>
            {PROFILE.shortName}
            <span className="brand-suffix"> // Portfolio</span>
          </span>
          </a>

          <div className="site-header__controls">
            <nav className="nav-desktop" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a key={item.id} href={item.href} className="nav-link">
                  <span className="nav-link__code">{item.code}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle menu-toggle--ring"
              aria-expanded={menuOpen}
              aria-controls="site-nav-drawer"
              aria-label="Open navigation menu"
              onClick={openDrawer}
            >
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
                <rect y="1" width="20" height="2.5" fill="currentColor" />
                <rect y="6.75" width="20" height="2.5" fill="currentColor" />
                <rect y="12.5" width="20" height="2.5" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="site-nav-drawer"
          className={`nav-drawer${closing ? " nav-drawer--closing" : ""}`}
          style={{
            "--drawer-cx": clipOrigin.cx,
            "--drawer-cy": clipOrigin.cy
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Channel menu"
        >
          <img
            src={drawerBgPattern}
            alt=""
            aria-hidden="true"
            width="1200"
            height="800"
            className="nav-drawer__bg"
          />
          <img
            src={decoFlowerRgb}
            alt=""
            aria-hidden="true"
            width="220"
            height="220"
            className="nav-drawer__flower-rgb p4-flower p4-flower--cw-slow"
          />
          <img
            src={decoFlowerAmber}
            alt=""
            aria-hidden="true"
            width="140"
            height="140"
            className="nav-drawer__flower-amber p4-flower p4-flower--cw-fast"
          />

          <div className="container nav-drawer__inner">
            <div className="nav-drawer__head">
              <span className="section-eyebrow section-eyebrow--dark">Channel Select</span>
              <button
                ref={closeRef}
                type="button"
                className="modal-close"
                onClick={() => closeDrawer(true)}
                aria-label="Close navigation menu"
              >
                Close
              </button>
            </div>

            <div className="nav-drawer__grid">
              <nav className="nav-drawer__links" aria-label="Channel links">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    className="nav-drawer__link"
                    onClick={() => closeDrawer(false)}
                  >
                    <span>{item.label}</span>
                    <span className="nav-drawer__code">{item.code}</span>
                  </a>
                ))}
              </nav>

              <aside className="nav-drawer__meta" aria-label="Quick profile summary">
                <p className="nav-drawer__meta-title">Broadcast Spec</p>
                <dl className="nav-drawer__spec-list">
                  {PROFILE_SPEC.slice(0, 5).map((item) => (
                    <div key={item.key} className="nav-drawer__spec-row">
                      <dt>{item.key}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="nav-drawer__socials">
                  {CONTACT.channels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.id === "email" ? undefined : "_blank"}
                      rel={ch.id === "email" ? undefined : "noreferrer"}
                      className="tv-chip"
                    >
                      {ch.label}
                    </a>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

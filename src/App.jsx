import { useState } from "react";
import Header from "./components/Header";
import LoadingIntro from "./components/LoadingIntro";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import SpecSection from "./components/SpecSection";
import ContactSection from "./components/ContactSection";
import { PROFILE, PROJECTS } from "./data/portfolio";
import heroSkyBg from "./assets/p4/hero-sky-bg.webp";
import heroSlashTop from "./assets/p4/hero-slash-top.svg";
import decoFlowerRgb from "./assets/p4/deco-flower-rgb.svg";
import decoFlowerAmber from "./assets/p4/deco-flower-amber.svg";
import decoFlowerInk from "./assets/p4/deco-flower-ink.svg";
import decoGlasses from "./assets/p4/deco-glasses.svg";
import iconCrtTv from "./assets/p4/icon-crt-tv.svg";

const SMPTE_COLORS = ["#fff300", "#00deff", "#00e676", "#ff1e56", "#ffc000", "#ffffff"];

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);

  return (
    <>
      <LoadingIntro />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <section id="top" className="hero" aria-labelledby="hero-heading">
          <div className="hero__backdrop">
            <img
              src={heroSkyBg}
              alt=""
              aria-hidden="true"
              width="1600"
              height="900"
              fetchPriority="high"
              className="hero__bg"
            />
            <img
              src={heroSlashTop}
              alt=""
              aria-hidden="true"
              width="1200"
              height="520"
              className="hero__slash-top"
            />
            <div className="hero__shimmer" aria-hidden="true" />
            <div className="hero__yellow-sweep" aria-hidden="true" />
            <img
              src={decoGlasses}
              alt=""
              aria-hidden="true"
              width="320"
              height="160"
              className="hero__glasses"
            />

            <div className="container hero__stage">
              <div className="hero__grid">
                <div className="hero__frame-wrap">
                  <figure className="portrait-card">
                    <img
                      src={PROFILE.photo.src}
                      alt={PROFILE.photo.alt}
                      width={PROFILE.photo.width}
                      height={PROFILE.photo.height}
                      fetchPriority="high"
                      className="portrait-card__img"
                    />
                    <figcaption className="portrait-card__caption">
                      <span>{PROFILE.shortName}</span>
                      <span>{PROFILE.location}</span>
                    </figcaption>
                  </figure>
                </div>

                <div className="hero__copy">
                  <div className="hero__lockup">
                    <span className="section-eyebrow">Midnight Channel // v2</span>
                    <span className="smpte-bars" aria-hidden="true">
                      {SMPTE_COLORS.map((hex) => (
                        <span key={hex} style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                  </div>

                  <h1 id="hero-heading" className="hero__title">
                    {PROFILE.name}
                  </h1>
                  <p className="hero__role">{PROFILE.role}</p>
                  <p className="hero__summary">{PROFILE.summary}</p>
                  <div className="hero__actions">
                    <a href="#projects" className="btn btn--p4-cyan">
                      <img
                        src={iconCrtTv}
                        alt=""
                        aria-hidden="true"
                        width="22"
                        height="22"
                        className="btn__tv-icon btn__tv-icon--swing"
                      />
                      <span>Inspect Selected Works</span>
                    </a>
                    <a href="#contact" className="btn btn--secondary">
                      Send Mail
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a href="#projects" className="hero-scroll-cue" aria-label="Scroll to projects">
              <span className="hero-scroll-cue__label">Scroll</span>
              <span className="hero-scroll-cue__track" aria-hidden="true">
                <span className="hero-scroll-cue__line" />
              </span>
            </a>
          </div>

          <img
            src={decoFlowerInk}
            alt=""
            aria-hidden="true"
            width="140"
            height="140"
            className="hero__flower-ink p4-flower p4-flower--ccw-fast"
          />
          <img
            src={decoFlowerAmber}
            alt=""
            aria-hidden="true"
            width="140"
            height="140"
            className="hero__flower-amber p4-flower p4-flower--cw-fast"
          />
          <img
            src={decoFlowerRgb}
            alt=""
            aria-hidden="true"
            width="220"
            height="220"
            className="hero__flower-rgb p4-flower p4-flower--cw-slow"
          />

          <div className="hero-tv-strip">
            <div className="container hero-tv-strip__inner">
              <span className="hero-tv-strip__label">Featured Broadcasts</span>
              <div className="hero-tv-strip__links">
                {PROJECTS.map((project) => (
                  <a
                    key={project.id}
                    href="#projects"
                    className="tv-chip"
                    onClick={() => setSelectedProjectId(project.id)}
                  >
                    <span>{project.code}</span>
                    <span>{project.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ProjectsSection
          selectedId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <SkillsSection />
        <AboutSection />
        <SpecSection />
        <ContactSection />
      </main>
    </>
  );
}

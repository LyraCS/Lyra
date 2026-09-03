import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import bgImage from "./assets/bg.webp";
import bgMobileImage from "./assets/bg-mobile.webp";
import bgAboutImage from "./assets/bg-about-mobile.webp";
import bgAboutDesktopImage from "./assets/bg-about.webp";
import portraitImage from "./assets/sakamoto.png";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#" },
];
const SOCIAL_LINKS = [
  { label: "GitHub", url: "https://github.com/LyraCS" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/gemilangromadhonaputra/" },
  { label: "Instagram", url: "https://instagram.com/gemmii._" },
];

const PROJECTS = [
  {
    name: "IUJP",
    stack: "REACT · TS",
    desc: "Web page for IUJP (Izin Usaha Jasa Pertambangan) consulting and licensing services for mining support companies in Indonesia.",
  },
  {
    name: "LegalOne",
    stack: "REACT · TS",
    desc: "Business/legal identity web for LegalOne, a notary and business-legalization service.",
  },
  {
    name: "Athenaeum",
    stack: "REACT · TAILWIND",
    desc: "A low-lit ancient Greek gallery archive portfolio built with React + Tailwind CSS.",
  },
  {
    name: "ATLAS",
    stack: "REACT · TS",
    desc: "Intent-first travel discovery, a front-end portfolio piece built with React + Tailwind CSS.",
  },
];

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.title = "Lyra";
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <section className="relative h-[100dvh] w-full overflow-hidden bg-black">
        {/* Background image */}
        <img
          src={bgMobileImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover sm:hidden"
        />
        <img
          src={bgImage}
          alt=""
          className="absolute inset-0 hidden h-full w-full object-cover sm:block"
        />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a
          href="#"
          className="anim-fade-up group relative flex items-center gap-2 font-display text-lg tracking-wide text-white transition-all duration-300 hover:tracking-[0.12em]"
          style={{ animationDelay: "800ms" }}
        >
          <img
            src="/sakamoto.jpeg"
            alt=""
            className="h-8 w-8 rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          LYRA
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
        </a>

        <div className="hidden items-start gap-16 sm:flex lg:gap-24">
          <span
            className="anim-fade-up font-mono text-sm text-black"
            style={{ animationDelay: "900ms" }}
          >
            2026
          </span>

          <nav className="flex flex-col gap-0.5 font-mono text-sm text-black">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                className="anim-fade-up relative w-fit transition-opacity duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:opacity-70 hover:after:w-full"
                style={{ animationDelay: `${1000 + i * 80}ms` }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-0.5 font-mono text-sm text-black">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="anim-fade-up relative w-fit transition-opacity duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:opacity-70 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
          className="anim-fade-up relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 sm:hidden"
          style={{ animationDelay: "900ms" }}
        >
          <span className="h-[1.5px] w-6 bg-white" />
          <span className="h-[1.5px] w-6 bg-white" />
          <span className="h-[1.5px] w-6 bg-white" />
        </button>
      </header>

      {/* Marquee */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden py-[4vh] sm:top-[14vh]"
        style={{ animationDelay: "500ms" }}
      >
        <div className="marquee flex w-max whitespace-nowrap font-display text-[16vh] font-semibold leading-none tracking-tight text-white sm:text-[26vh]">
          <span className="pr-[6vw]">LYRA - WEB&nbsp;DEV</span>
          <span className="pr-[6vw]">LYRA - WEB&nbsp;DEV</span>
        </div>
      </div>

      {/* Front portrait cutout, above marquee */}
      <img
        src={portraitImage}
        alt="Portrait"
        className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-contain"
      />

      {/* Cream rule */}
      <div className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-white sm:inset-x-10 sm:bottom-28" />

      {/* Footer */}
      <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-display text-xs leading-relaxed text-white sm:z-10 sm:px-10 sm:pb-8 sm:text-base">
        <div
          className="anim-fade-up font-semibold text-white"
          style={{ animationDelay: "1400ms" }}
        >
          <p>Frontend Developer</p>
          <p>React &amp; Tailwind</p>
          <p>Open For Hire</p>
        </div>
        <div
          className="anim-fade-up text-right font-semibold text-black"
          style={{ animationDelay: "1550ms" }}
        >
          <p>Currently accepting</p>
          <p>freelance projects</p>
          <p>and remote opportunities</p>
        </div>
      </footer>

      {/* Mobile drawer backdrop */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile drawer panel */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-[80%] max-w-sm overflow-y-auto bg-[#141414] px-8 py-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] sm:w-full sm:max-w-none sm:px-16 sm:py-14 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
          className={`absolute right-6 top-6 z-50 text-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            drawerOpen
              ? "rotate-0 opacity-100 delay-300"
              : "rotate-90 opacity-0"
          }`}
        >
          <X size={26} strokeWidth={1.5} />
        </button>

        <div
          className={`transition-all duration-500 ${
            drawerOpen
              ? "translate-y-0 opacity-100 delay-[250ms]"
              : "translate-y-6 opacity-0"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
            Site Index
          </p>
          <nav className="mt-4 flex flex-col gap-2">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                className={`font-display text-4xl text-white transition-all duration-500 sm:text-6xl ${
                  drawerOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: `${300 + i * 80}ms` }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div
          className={`mt-12 transition-all duration-500 ${
            drawerOpen
              ? "translate-y-0 opacity-100 delay-500"
              : "translate-y-4 opacity-0"
          }`}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
            Find Me
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className={`font-mono text-sm text-white transition-all duration-500 ${
                  drawerOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: `${550 + SOCIAL_LINKS.indexOf(link) * 60}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      </section>
      <Work />
      <About />
    </>
  );
}

function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" ref={ref} className="scroll-mt-8 bg-black text-white">
      <div
        className={`work-reveal ${inView ? "in-view" : ""}`}
      >
        <div className="px-6 pt-16 sm:px-10 sm:pt-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
            Work / Selected Projects
          </h2>
        </div>

        <ul className="mt-10 sm:mt-14">
          {PROJECTS.map((p) => (
            <li key={p.name}>
              <a
                href="#"
                className="block transition-opacity duration-300 hover:opacity-60"
              >
                <div className="px-6 sm:px-10">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-5xl leading-none tracking-tight sm:text-7xl">
                      {p.name}
                    </h3>
                    <span className="mt-3 shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-white/70 sm:mt-0 sm:text-sm">
                      {p.stack}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-sm font-sans leading-relaxed text-white/60 sm:text-base">
                    {p.desc}
                  </p>
                </div>
                <div className="mt-6 h-0.5 bg-white" />
              </a>
              <div className="h-10 sm:h-12" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const meta = [
    { label: "Location", value: "Depok, Indonesia" },
    { label: "Status", value: "Open for hire" },
    { label: "Stack", value: "React · TypeScript · Tailwind CSS" },
    { label: "Focus", value: "Frontend, UI/UX" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative scroll-mt-8 overflow-hidden bg-[#efeee9] text-[#0a0a0a]"
    >
      <img
        src={bgAboutImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover sm:hidden"
      />
      <img
        src={bgAboutDesktopImage}
        alt=""
        className="absolute inset-0 hidden h-full w-full object-cover sm:block"
      />
      <div className={`work-reveal relative ${inView ? "in-view" : ""}`}>
        <div className="px-6 py-24 sm:px-10 sm:py-32">
          <div className="grid gap-14 sm:grid-cols-5 sm:gap-12">
            <div className="about-col sm:col-span-3">
              <p className="font-display text-3xl leading-tight tracking-tight sm:text-6xl">
                “I build interfaces the way I&rsquo;d want to be haunted by them
                — quiet, deliberate, hard to forget.”
              </p>
            </div>
            <div className="about-col sm:col-span-2">
              <p className="text-base leading-relaxed text-[#0a0a0a]/80">
                Frontend developer working mostly in React and Tailwind,
                currently finishing a CS degree while building freelance and
                portfolio work on the side. I care more about type, rhythm, and
                restraint than component libraries — most of what I build starts
                as a layout problem before it&rsquo;s ever a code problem.
              </p>
              <dl className="mt-10 space-y-3 font-mono text-xs uppercase tracking-[0.2em]">
                {meta.map((m) => (
                  <div key={m.label} className="flex justify-between gap-6">
                    <dt className="text-[#0a0a0a]/50">{m.label}</dt>
                    <dd className="text-right">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

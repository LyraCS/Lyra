import profilePhoto from "../assets/pasfoto.jpg";
import herculesShot from "../assets/projects/hercules.webp";
import legaloneShot from "../assets/projects/legalone.webp";
import izinIujpShot from "../assets/projects/izin-iujp.webp";
import atlasShot from "../assets/projects/atlas.webp";
import athenaeumShot from "../assets/projects/athenaeum.webp";
import sertifLspPdf from "../assets/ceritificates/Sertif LSP.pdf";
import ijazahPdf from "../assets/ceritificates/Ijazah.pdf";
import transkripNilaiPdf from "../assets/ceritificates/Transkrip Nilai.pdf";
import dbmsBasicsPdf from "../assets/ceritificates/Database Management System Basics.pdf";
import dbFundamentalsPdf from "../assets/ceritificates/Database Systems Fundamentals.pdf";
import advDbPdf from "../assets/ceritificates/Advanced Database Systems.pdf";

export const PROFILE = {
  name: "Gemilang Romadhona Putra",
  shortName: "Gemi",
  moniker: "Gemi",
  role: "Full-Stack Web Developer & Data Engineer",
  location: "Depok, West Java, Indonesia",
  photo: {
    src: profilePhoto,
    alt: "Portrait of Gemilang Romadhona Putra",
    width: 559,
    height: 840
  },
  summary:
    "Informatics graduate from Universitas Gunadarma building end-to-end web applications with Next.js, React, TypeScript, REST APIs, and PostgreSQL alongside AI-powered systems. BNSP-certified Associate Data Engineer and Lead Lab Assistant teaching SQL, database design, and web development.",
  approach:
    "On the frontend I care about visual hierarchy, interaction design, micro-interactions, accessibility, and clean architecture. I use AI tools to explore, prototype, and iterate faster, while the creative and engineering decisions stay mine.",
  quote:
    "I turn \"just make it work\" into \"wait this is actually beautiful\", well, depends on how you look at it."
};

export const NAV_ITEMS = [
  { id: "projects", code: "Ch.01", label: "Projects", href: "#projects" },
  { id: "skills", code: "Ch.02", label: "Skills", href: "#skills" },
  { id: "about", code: "Ch.03", label: "About", href: "#about" },
  { id: "spec", code: "Ch.04", label: "Spec", href: "#spec" },
  { id: "contact", code: "Ch.05", label: "Contact", href: "#contact" }
];

export const PROFILE_SPEC = [
  { key: "Name", value: "Gemilang Romadhona Putra" },
  { key: "Role", value: "Full-Stack Web Developer & Data Engineer" },
  { key: "Location", value: "Depok, West Java, Indonesia" },
  { key: "Education", value: "S1 Informatika, Universitas Gunadarma (Sep 2022 - Aug 2026)" },
  { key: "Certification", value: "Associate Data Engineer, BNSP (Jul 2026 - Jun 2029)" },
  { key: "Core Stack", value: "Next.js, React 19, TypeScript, PostgreSQL, Python, RAG / LangChain" },
  { key: "Teaching", value: "Lead Lab Assistant, Informatics Laboratory (SQL & Database Design)" },
  {
    key: "GitHub",
    value: "github.com/LyraCS",
    href: "https://github.com/LyraCS"
  },
  {
    key: "Email",
    value: "gemilangromadhona.p15@gmail.com",
    href: "mailto:gemilangromadhona.p15@gmail.com"
  }
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Works" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "editorial", label: "Editorial & Business" },
  { id: "interactive", label: "Interactive Showcase" }
];

export const PROJECTS = [
  {
    id: "hercules",
    code: "01",
    name: "Hercules",
    type: "Full-stack PWA",
    category: "fullstack",
    screenshot: {
      src: herculesShot,
      alt: "Hercules offline-first gym tracker web application screenshot",
      width: 960,
      height: 600
    },
    summary: "Offline-first gym tracker for solo and partnered training",
    description:
      "Hercules is a mobile-first, offline-first gym tracking PWA for solo and partnered training. Workouts are logged locally in IndexedDB and synced via a FIFO outbox when a connection returns, alongside a persistent rest timer, 876 seeded exercises, PR tracking, and Visbody PDF body-scan imports. Built as a multi-user system with partner invite codes and shared sessions.",
    stack: [
      { name: "Next.js 16" },
      { name: "TypeScript" },
      {
        name: "Supabase",
        note: "Postgres, Auth, and Row Level Security for multi-user sync and partner sharing."
      },
      {
        name: "Dexie",
        note: "Local-first IndexedDB store with a FIFO outbox and custom service worker."
      },
      { name: "Tailwind CSS 4" }
    ],
    links: [
      { label: "Live Demo", url: "https://gym-track-omega-ivory.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/hercules.app" }
    ]
  },
  {
    id: "legalone",
    code: "02",
    name: "LegalOne",
    type: "Business website",
    category: "editorial",
    screenshot: {
      src: legaloneShot,
      alt: "LegalOne notary and legal service website screenshot",
      width: 960,
      height: 600
    },
    summary: "Editorial-style site for a notary and legal service",
    description:
      "LegalOne is a single-page business identity site for a notary and business-legalization service. It is framed like an editorial magazine issue instead of a template SaaS landing page, so the legal process feels approachable and clear. The page runs from About, Services, and Pricing tiers through Process, Team, and FAQ to a contact section, with copy in Bahasa Indonesia.",
    stack: [
      { name: "React 19" },
      { name: "TypeScript" },
      {
        name: "Tailwind CSS 4",
        note: "Theme tokens for ink, paper, and a gold accent, no UI library."
      },
      { name: "Vite 6" }
    ],
    links: [
      { label: "Live Demo", url: "https://legalone-three.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/LegalOne" }
    ]
  },
  {
    id: "izin-iujp",
    code: "03",
    name: "Izin-IUJP",
    type: "Landing page",
    category: "editorial",
    screenshot: {
      src: izinIujpShot,
      alt: "Izin-IUJP mining licensing consultancy landing page screenshot",
      width: 960,
      height: 600
    },
    summary: "Licensing consultancy landing page for mining services",
    description:
      "A landing page for IUJP (Izin Usaha Jasa Pertambangan) consulting and licensing services, written for mining support companies in Indonesia. It follows an Industrial Editorial direction with a dark base, a burnt-orange accent, and Barlow type, so it reads as credible and institutional. Sections include a trust strip, services, process, interactive FAQ, and a full-screen mobile menu.",
    stack: [
      { name: "React 19" },
      { name: "TypeScript" },
      { name: "Vite" },
      {
        name: "CSS custom properties",
        note: "Token-based design for easy theming."
      }
    ],
    links: [
      { label: "Live Demo", url: "https://izin-iujp.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/Izin-IUJP" }
    ]
  },
  {
    id: "atlas",
    code: "04",
    name: "ATLAS",
    type: "Front-end portfolio piece",
    category: "interactive",
    screenshot: {
      src: atlasShot,
      alt: "ATLAS travel discovery by intent interface screenshot",
      width: 960,
      height: 600
    },
    summary: "Travel discovery by intent, with explained matches",
    description:
      "ATLAS is a travel-discovery concept that asks how a place should feel rather than where you are going. You tick intents such as quiet, warm, or walkable, and ten curated destinations narrow live, with every match annotated by the intent that earned it. Designed as an umber-and-sand field guide with scroll-triggered motion and a full reduced-motion fallback.",
    stack: [
      {
        name: "React 18",
        note: "Routing and animation are hand-rolled, with no routing or animation library."
      },
      { name: "TypeScript" },
      {
        name: "Tailwind CSS 4",
        note: "Design tokens defined with @theme, no UI library."
      },
      {
        name: "Vite",
        note: "Serverless single-page app with hash-based routing."
      }
    ],
    links: [
      { label: "Live Demo", url: "https://atlas-mu-rouge.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/ATLAS" }
    ]
  },
  {
    id: "athenaeum",
    code: "05",
    name: "Athenaeum",
    type: "Design showcase",
    category: "interactive",
    screenshot: {
      src: athenaeumShot,
      alt: "Athenaeum archive of ancient texts showcase screenshot",
      width: 960,
      height: 600
    },
    summary: "A museum-at-night archive of ancient texts",
    description:
      "Athenaeum is a portfolio concept that presents an archive of ancient texts like a museum at night: a black-velvet gallery where each object sits under its own brass lamp. Visitors browse the holdings, filter by medium (papyrus, scroll, tablet, or codex), and page through exhibits in a detail modal with keyboard arrows.",
    stack: [
      { name: "React 19" },
      { name: "Tailwind CSS 4" },
      { name: "Vite" },
      {
        name: "Cinzel and Lora",
        note: "Cinzel for display, Lora for body text, from Google Fonts."
      }
    ],
    links: [
      { label: "Live Demo", url: "https://athenaeum-one.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/Athenaeum" }
    ]
  }
];

export const SKILL_GROUPS = [
  {
    id: "database",
    code: "01",
    label: "Database & Data",
    title: "Database & Data Engineering",
    skills: [
      {
        name: "Database Management",
        note: "I teach database fundamentals as a laboratory assistant at Universitas Gunadarma, and I trained further through LepKom courses in database management systems, database design, and advanced database systems. My BNSP data engineer certification also covers designing and creating databases and managing metadata and master data."
      },
      {
        name: "PostgreSQL",
        note: "PostgreSQL is one of the main tools I highlight on my CV, alongside Python and React. I use it for relational schemas and SQL work, building on the database design and query skills I teach and trained in."
      },
      {
        name: "SQL (DDL, DML, Advanced Queries)",
        note: "I teach SQL in the Database Systems practicum, from defining tables with DDL to manipulating data with DML and writing more advanced queries. I trained on it through LepKom courses on basic and advanced SQL, and using SQL is one of the competency units in my BNSP certification."
      },
      {
        name: "Relational Database Design",
        note: "I teach relational database design in the practicum and studied it through LepKom courses on conceptual modeling, the relational data model, and relational mapping. It is also at the core of my BNSP data engineer certification."
      },
      {
        name: "Data Modeling",
        note: "I learned conceptual data modeling in a LepKom course on database systems fundamentals, turning requirements into an organized data structure before any tables are built."
      },
      {
        name: "MySQL / SQL Server / Oracle",
        note: "I practiced DDL, DML, and SELECT queries across MySQL, SQL Server, and Oracle in LepKom database management courses, reinforcing the same relational concepts across three engines."
      }
    ]
  },
  {
    id: "web",
    code: "02",
    label: "Web & Frontend",
    title: "Web & Frontend Development",
    skills: [
      {
        name: "React & Next.js",
        note: "React is the framework behind all five featured projects, from ATLAS on React 18 to LegalOne, Izin-IUJP, Athenaeum on React 19, and Hercules on Next.js 16."
      },
      {
        name: "TypeScript & JavaScript",
        note: "Hercules, ATLAS, LegalOne, and Izin-IUJP are written in TypeScript to keep data-driven interfaces safe to refactor, while JavaScript powers interactive details like keyboard navigation, modals, and accordions."
      },
      {
        name: "Tailwind CSS & CSS Tokens",
        note: "I use Tailwind CSS 4 and custom CSS properties with explicit design tokens (no off-the-shelf UI component libraries) so each project keeps its own distinct identity."
      },
      {
        name: "Accessibility & Semantic HTML",
        note: "I write semantic markup with landmarks, skip links, keyboard navigation, and labelled controls, treating accessibility and prefers-reduced-motion as core structure."
      }
    ]
  },
  {
    id: "programming-ai",
    code: "03",
    label: "Programming & AI",
    title: "Programming & AI/ML",
    skills: [
      {
        name: "Python",
        note: "Python is the language behind my AI work, including the Retrieval-Augmented Generation chatbot I built for my thesis alongside Streamlit, LangChain, and ChromaDB."
      },
      {
        name: "Retrieval-Augmented Generation (RAG)",
        note: "RAG was the core of my thesis, Asisten Skripsi Informatika. The chatbot retrieves relevant passages from a knowledge base and gives them to a language model so answers stay grounded in source material."
      },
      {
        name: "LangChain, ChromaDB & Groq",
        note: "I used LangChain to wire the RAG pipeline, ChromaDB to store and search document embeddings, and Groq for language model inference, served through a Streamlit interface."
      },
      {
        name: "CNN & YOLO",
        note: "I wrote a scientific paper on a fire detection system based on a convolutional neural network (CNN) and YOLO for real-time object localization in images and video frames."
      },
      {
        name: "Java",
        note: "Java is part of the programming foundation from my Informatics degree at Universitas Gunadarma, complementing Python for AI work and TypeScript for the web."
      }
    ]
  },
  {
    id: "tools",
    code: "04",
    label: "Tools & Leadership",
    title: "Tools & Practices",
    skills: [
      {
        name: "Git & GitHub",
        note: "I maintain my projects in Git and publish them on GitHub at github.com/LyraCS with READMEs and live deployments."
      },
      {
        name: "Technical Documentation",
        note: "As a laboratory assistant I wrote the Compilation Techniques learning module and maintain technical documentation, teaching materials, and presentation decks."
      },
      {
        name: "Practicum Planning & Evaluation",
        note: "In the Database Systems practicum I plan sessions, coordinate fellow assistants, and handle evaluation and reporting with the teaching team."
      },
      {
        name: "Team Coordination",
        note: "I managed the Gunadarma Esports team from August 2023 to May 2025, coordinating schedules, training plans, and tournament preparation through structured communication."
      }
    ]
  }
];

export const EXPERIENCE = [
  {
    no: "01",
    name: "Lab Assistant, Informatics Laboratory (Contract)",
    period: "Aug 2025 - Present",
    status: "Active",
    overview:
      "At the Informatics Laboratory of Universitas Gunadarma I teach the Database Systems practicum covering SQL and database design, coordinate fellow assistants, and maintain technical documentation and teaching materials.",
    highlights: [
      "Teaches SQL and database design in the Database Systems practicum",
      "Plans and coordinates practicum sessions and assistant teams",
      "Authored the Compilation Techniques learning module"
    ]
  },
  {
    no: "02",
    name: "Associate Data Engineer (BNSP)",
    period: "Jul 2026 - Jun 2029",
    status: "Certified",
    overview:
      "Competency certification from Badan Nasional Sertifikasi Profesi (BNSP), issued through LSP Universitas Gunadarma for the Data Engineer Associate occupation in Artificial Intelligence, covering seven SKKNI competency units.",
    highlights: [
      "Designing and creating relational databases",
      "Using SQL for querying and manipulation",
      "Managing reference, master data, and metadata",
      "Building data integrations"
    ],
    documents: [{ label: "BNSP Certificate (PDF)", href: sertifLspPdf }]
  },
  {
    no: "03",
    name: "S1 Informatika, Universitas Gunadarma",
    period: "Sep 2022 - Aug 2026",
    status: "Completed",
    overview:
      "Studied Informatics at Universitas Gunadarma with a focus on web development, databases, and artificial intelligence.",
    highlights: [
      "Thesis: RAG chatbot \"Asisten Skripsi Informatika\" (Python, LangChain, ChromaDB, Groq, Streamlit)",
      "Scientific paper: real-time fire detection using CNN and YOLO",
      "Core focus: web development, databases, and AI systems"
    ],
    documents: [
      { label: "Ijazah / Degree Certificate (PDF)", href: ijazahPdf },
      { label: "Academic Transcript / Transkrip Nilai (PDF)", href: transkripNilaiPdf }
    ]
  },
  {
    no: "04",
    name: "Team Manager, Gunadarma Esports (Contract)",
    period: "Aug 2023 - May 2025",
    status: "Completed",
    overview:
      "Kept the esports team on schedule by coordinating training plans, tournament preparation, progress reporting, and task follow-ups for leadership.",
    highlights: [
      "Coordinated team schedules, training plans, and tournament prep",
      "Wrote progress reports and evaluations for leadership",
      "Resolved operational blockers through structured communication"
    ]
  },
  {
    no: "05",
    name: "LepKom Database Training",
    period: "Aug 2023 - Jun 2026",
    status: "Completed",
    overview:
      "Three structured database courses at Lembaga Pengembangan Komputerisasi (LepKom) spanning MySQL, SQL Server, Oracle, conceptual modeling, and advanced database systems.",
    highlights: [
      "Database Management System Basics (Aug 2023)",
      "Database Systems Fundamentals (Sep 2025)",
      "Advanced Database Systems (May - Jun 2026)"
    ],
    documents: [
      { label: "DBMS Basics (PDF)", href: dbmsBasicsPdf },
      { label: "DB Systems Fundamentals (PDF)", href: dbFundamentalsPdf },
      { label: "Advanced DB Systems (PDF)", href: advDbPdf }
    ]
  }
];

export const CONTACT = {
  email: "gemilangromadhona.p15@gmail.com",
  channels: [
    {
      id: "email",
      label: "Email",
      value: "gemilangromadhona.p15@gmail.com",
      href: "mailto:gemilangromadhona.p15@gmail.com",
      actionLabel: "Open Mail Client"
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/LyraCS",
      href: "https://github.com/LyraCS",
      actionLabel: "Visit GitHub"
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/gemilangromadhonaputra",
      href: "https://www.linkedin.com/in/gemilangromadhonaputra/",
      actionLabel: "Visit LinkedIn"
    }
  ]
};

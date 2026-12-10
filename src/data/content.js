import profilePhoto from "../assets/profile.webp";

export const PROFILE = {
  name: "Gemilang Romadhona Putra",
  shortName: "Gemi",
  role: "Full-Stack Web Developer & Data Engineer",
  location: "Depok, West Java, Indonesia",
  initials: "GR",
  photoSrc: "",
  photoAlt: "Profile photo of Gemilang Romadhona Putra"
};

export const MEDIA = {
  introVideo: "",
  loopVideo: "",
  projectVideo: "",
  skillsVideo: "",
  aboutVideo: "",
  contactVideo: ""
};

export const MENU_OPTIONS = [
  {
    id: "project",
    name: "PROJECT",
    description: "View Featured Works / Projects",
    rotation: -10,
    zIndex: 1,
    offsetX: -80,
    offsetY: 50,
    fontSize: "5.15rem",
    bannerScaleX: 1.07,
    bannerScaleY: 3.35,
    colorClass: "fill-button-3"
  },
  {
    id: "skills",
    name: "SKILLS",
    description: "View Tech Stack / Abilities",
    rotation: -10,
    zIndex: 2,
    offsetX: -45,
    offsetY: 38,
    fontSize: "4.55rem",
    bannerScaleX: 0.96,
    bannerScaleY: 3.05,
    colorClass: "fill-button-1"
  },
  {
    id: "about",
    name: "ABOUT",
    description: "View Profile / Philosophy",
    rotation: 1,
    zIndex: 3,
    offsetX: -75,
    offsetY: 35,
    fontSize: "4.85rem",
    bannerScaleX: 1.02,
    bannerScaleY: 3.25,
    colorClass: "fill-button-2"
  },
  {
    id: "contact",
    name: "CONTACT",
    description: "Send Mail / Contact Channels",
    rotation: 15,
    zIndex: 4,
    offsetX: -50,
    offsetY: 40,
    fontSize: "4.65rem",
    bannerScaleX: 1.04,
    bannerScaleY: 3.2,
    colorClass: "fill-button-3"
  }
];

export const PROJECTS = [
  {
    name: "LegalOne",
    type: "Business website",
    year: "",
    summary: "Editorial-style site for a notary and legal service",
    description:
      "LegalOne is a single-page business identity site for a notary and business-legalization service. It is framed like an editorial magazine issue instead of a template SaaS landing page, so the legal process feels approachable and premium. The page runs from About, Services and Pricing tiers through Process, Team and FAQ to a contact section, with copy in Bahasa Indonesia.",
    stack: [
      { name: "React 19" },
      { name: "TypeScript" },
      {
        name: "Tailwind CSS 4",
        note: "Theme tokens for ink, paper and a gold accent, no UI library."
      },
      { name: "Vite 6" }
    ],
    links: [
      { label: "Live Demo", url: "https://legalone-three.vercel.app" },
      { label: "Source Code", url: "https://github.com/LyraCS/LegalOne" }
    ],
    screenshots: []
  },
  {
    name: "Izin-IUJP",
    type: "Landing page",
    year: "",
    summary: "Licensing consultancy landing page for mining services",
    description:
      "A landing page for IUJP (Izin Usaha Jasa Pertambangan) consulting and licensing services, written for mining support companies in Indonesia. It follows an Industrial Editorial direction from the product requirements document, with a dark base, a burnt-orange accent and Barlow type, so it reads as credible and institutional. Sections include a trust strip, services, process, stats, an interactive FAQ and a call to action, plus a full-screen mobile menu.",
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
    ],
    screenshots: []
  },
  {
    name: "ATLAS",
    type: "Front-end portfolio piece",
    year: "",
    summary: "Travel discovery by intent, with explained matches",
    description:
      "ATLAS is a travel-discovery concept that asks how a place should feel rather than where you are going. You tick intents such as quiet, warm or walkable, and ten curated destinations narrow live, with every match annotated by the intent that earned it. It is designed as an umber-and-sand field guide with scroll-triggered motion and a full reduced-motion fallback. Destinations and figures are demonstration data.",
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
    ],
    screenshots: []
  },
  {
    name: "Athenaeum",
    type: "Design showcase",
    year: "",
    summary: "A museum-at-night archive of ancient texts",
    description:
      "Athenaeum is a portfolio concept that presents an archive of ancient texts like a museum at night: a black-velvet gallery where each object sits under its own brass lamp. Visitors browse the holdings, filter by medium (papyrus, scroll, tablet or codex) and page through exhibits in a detail modal with keyboard arrows. Login and collection data are design placeholders only.",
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
    ],
    screenshots: []
  },
  {
    name: "Hercules",
    type: "Full-stack PWA",
    year: "",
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
    ],
    screenshots: []
  }
];

export const SKILL_GROUPS = [
  {
    id: "database",
    code: "01",
    label: "DATABASE & DATA",
    title: "Database & Data Engineering",
    skills: [
      {
        name: "Database Management",
        note: "I teach database fundamentals as a laboratory assistant at Universitas Gunadarma, and I trained further through LepKom courses in database management systems, database design and advanced database systems. My BNSP data engineer certification also covers designing and creating databases and managing metadata and master data."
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
        note: "I teach relational database design in the practicum and studied it through LepKom courses on conceptual modeling, the relational data model and relational mapping. It is also at the core of my BNSP data engineer certification, which covers designing and creating databases."
      },
      {
        name: "Data Modeling",
        note: "I learned conceptual data modeling in a LepKom course on database systems fundamentals, turning requirements into an organized data structure before any tables are built. I apply the same thinking when I design relational databases."
      },
      {
        name: "MySQL",
        note: "I first worked with MySQL in a LepKom course on database management system basics, practicing DDL, DML and SELECT queries. It was one of three database systems in that course, together with SQL Server and Oracle."
      },
      {
        name: "SQL Server",
        note: "I practiced DDL, DML and SELECT on SQL Server in a LepKom course on database management system basics. The course covered MySQL and Oracle too, so the same relational concepts were practiced on three different systems."
      },
      {
        name: "Oracle",
        note: "I worked with Oracle in a LepKom course on database management system basics, using DDL, DML and SELECT commands. The same course covered MySQL and SQL Server, which let me practice the same relational concepts on three systems."
      }
    ]
  },
  {
    id: "web",
    code: "02",
    label: "WEB & FRONTEND",
    title: "Web & Frontend Development",
    skills: [
      {
        name: "Web Development",
        note: "I build responsive websites and interfaces with React, TypeScript and Tailwind CSS, published on GitHub as ATLAS, Athenaeum, LegalOne and Izin-IUJP. Each one has a live demo, and this portfolio is built the same way."
      },
      {
        name: "Frontend Web Development",
        note: "My focus is the interface: visual hierarchy, interaction design, micro-interactions, accessibility and clean frontend architecture. In ATLAS, for example, I wrote the routing and motion by hand and added a reduced-motion fallback instead of pulling in animation libraries."
      },
      {
        name: "React",
        note: "React is the framework behind all four of my GitHub projects, from ATLAS on React 18 to Athenaeum, LegalOne and Izin-IUJP on React 19. I build them as single-page apps with Vite and usually split a page into one component per section."
      },
      {
        name: "JavaScript",
        note: "JavaScript is the base of my frontend work, and Athenaeum is written in it. I use it for interaction details such as keyboard navigation, modals and accordions."
      },
      {
        name: "TypeScript",
        note: "ATLAS, LegalOne and Izin-IUJP are written in TypeScript, which keeps data-driven pages such as destinations, services and pricing tiers easier to change safely."
      },
      {
        name: "HTML5",
        note: "I write semantic markup with landmarks, skip links and labelled controls, as in ATLAS, so pages work with keyboards and assistive technology. I treat accessibility as part of the structure, not an afterthought."
      },
      {
        name: "CSS3",
        note: "I style with design tokens and custom properties, for example the burnt-orange industrial palette of Izin-IUJP and the umber-and-sand field-guide look of ATLAS. I also handle responsive layouts and motion, including prefers-reduced-motion fallbacks."
      },
      {
        name: "Tailwind CSS",
        note: "I use Tailwind CSS 4 with theme tokens for color and type in ATLAS, Athenaeum and LegalOne, without a UI component library. Defining the palette and fonts once as tokens keeps each site's look consistent."
      }
    ]
  },
  {
    id: "programming-ai",
    code: "03",
    label: "PROGRAMMING & AI/ML",
    title: "Programming & AI/ML",
    skills: [
      {
        name: "Python",
        note: "Python is the language behind my AI work, including the Retrieval-Augmented Generation chatbot I built for my thesis. It sits next to Streamlit, LangChain and ChromaDB in that project, and it is listed with React and PostgreSQL as a core skill on my CV."
      },
      {
        name: "Java",
        note: "Java is part of the programming foundation from my Informatics degree at Universitas Gunadarma. It complements Python, which I use for AI work, and the JavaScript and TypeScript I use for the web."
      },
      {
        name: "Retrieval-Augmented Generation (RAG)",
        note: "RAG was the core of my thesis, Asisten Skripsi Informatika. The chatbot retrieves relevant passages from a knowledge base and gives them to a language model, so answers stay grounded in the source material instead of relying on the model alone."
      },
      {
        name: "LangChain",
        note: "I used LangChain in my thesis chatbot to connect the steps of the RAG pipeline, from loading and retrieving documents to prompting the language model."
      },
      {
        name: "ChromaDB",
        note: "ChromaDB is the vector database in my thesis chatbot. It stores document embeddings so the app can find the passages most relevant to a question."
      },
      {
        name: "Streamlit",
        note: "Streamlit provides the web interface of my thesis chatbot, so the RAG pipeline can be used from a simple chat page. Because it keeps the app in Python, the interface and the pipeline live in one codebase."
      },
      {
        name: "Groq",
        note: "Groq provides the language model inference in my thesis chatbot, generating answers from the passages retrieved from the knowledge base."
      },
      {
        name: "CNN",
        note: "I wrote a scientific paper on a fire detection system based on a convolutional neural network, a model that learns to recognize visual patterns in images."
      },
      {
        name: "YOLO",
        note: "YOLO, a real-time object detection model, was the other half of my fire detection paper. It locates fire in an image or video frame instead of only classifying it."
      }
    ]
  },
  {
    id: "tools",
    code: "04",
    label: "TOOLS & PRACTICES",
    title: "Tools & Practices",
    skills: [
      {
        name: "Git & GitHub",
        note: "I keep my work in Git and publish it on GitHub at github.com/LyraCS. The projects pinned there (LegalOne, Izin-IUJP, ATLAS and Athenaeum) each come with a README and a live demo."
      },
      {
        name: "Technical Documentation",
        note: "As a laboratory assistant I wrote the Compilation Techniques learning module and maintain technical documentation, teaching materials and presentation decks. Several of my GitHub projects also start from a written product requirements document."
      },
      {
        name: "Practicum Planning & Evaluation",
        note: "In the Database Systems practicum I plan how sessions run, coordinate the other assistants, and handle the evaluation and reporting of practicum results. I do this together with the teaching team to improve the quality of the learning process."
      },
      {
        name: "Team Coordination",
        note: "I managed the Gunadarma Esports team from August 2023 to May 2025, coordinating schedules, training plans and tournament preparation so everything ran on time. I tracked tasks and targets, resolved blockers through structured communication, and wrote progress reports for leadership. I apply the same coordination to the practicum assistants today."
      }
    ]
  }
];

export const SKILL_TABS = SKILL_GROUPS.map(({ id, code, label }) => ({
  id,
  code,
  label
}));

export const GUIDE_HINTS = {
  select: { key: "↑↓", label: "Select" },
  category: { key: "←→", label: "Category" },
  project: { key: "←→", label: "Project" },
  confirm: { key: "ENTER", label: "Confirm" },
  open: { key: "ENTER", label: "Open" },
  back: { key: "ESC", label: "Back" },
  close: { key: "ESC", label: "Close" },
  mute: { key: "M", label: "Sound" }
};

export const GUIDE = {
  menu: {
    project: {
      text: "View Featured Works / Projects",
      hints: ["select", "confirm", "close", "mute"]
    },
    skills: {
      text: "View Tech Stack / Abilities",
      hints: ["select", "confirm", "close", "mute"]
    },
    about: {
      text: "View Profile / Philosophy",
      hints: ["select", "confirm", "close", "mute"]
    },
    contact: {
      text: "Send Mail / Contact Channels",
      hints: ["select", "confirm", "close", "mute"]
    }
  },
  skills: {
    roster: {
      text: "Which category do you want to view?",
      hints: ["select", "confirm", "back", "mute"]
    },
    list: {
      text: "Which skill do you want to view?",
      hints: ["select", "back", "mute"]
    }
  },
  about: {
    default: {
      text: "Which entry do you want to view?",
      hints: ["select", "back", "mute"]
    }
  },
  projects: {
    list: {
      text: "Which project do you want to view?",
      hints: ["select", "confirm", "back", "mute"]
    },
    detailEmpty: {
      text: "Switch projects or return to list",
      hints: ["project", "back", "mute"]
    },
    detailStack: {
      text: "Technologies used in this project",
      hints: ["select", "project", "back", "mute"]
    },
    detailLink: {
      text: "Open this link in a new tab?",
      hints: ["select", "project", "open", "back", "mute"]
    }
  },
  contact: {
    email: {
      text: "Send me a mail?",
      hints: ["select", "open", "back", "mute"]
    },
    emailSingle: {
      text: "Send me a mail?",
      hints: ["open", "back", "mute"]
    },
    link: {
      text: "Open this profile?",
      hints: ["select", "open", "back", "mute"]
    },
    linkSingle: {
      text: "Open this profile?",
      hints: ["open", "back", "mute"]
    },
    empty: {
      text: "Which channel do you want to use?",
      hints: ["back", "mute"]
    }
  }
};

export const SKILL_GUIDE = {
  roster: GUIDE.skills.roster.text,
  list: GUIDE.skills.list.text
};

export const ABOUT = {
  paragraphs: [
    "I am Gemilang Romadhona Putra, a full-stack web developer and data engineer based in Depok, West Java. I graduated in Informatics from Universitas Gunadarma, building end-to-end web applications with Next.js, React, TypeScript, REST APIs, and PostgreSQL alongside AI-powered systems. I am a BNSP-certified Associate Data Engineer and a Lead Lab Assistant teaching SQL, database design, and web development.",
    "On the frontend I care about visual hierarchy, interaction design, micro-interactions, accessibility and clean architecture. I use AI tools to explore, prototype and iterate faster, while the creative and engineering decisions stay mine."
  ],
  quote:
    'I turn "just make it work" into "wait this is actually beautiful", well, depends on how you look at it.',
  quoteAuthor: "Lyra"
};

export const ABOUT_STATUS_LABELS = {
  done: "Done",
  active: "Active"
};

export const ABOUT_WATERMARK_LABELS = {
  done: "COMPLETE",
  active: "ONGOING"
};

export const ABOUT_ENTRIES = [
  {
    no: 1,
    name: "Profile",
    period: "",
    status: "",
    photo: {
      src: profilePhoto,
      alt: "Portrait of Gemilang Romadhona Putra",
      width: 720,
      height: 960,
      objectPosition: "50% 30%"
    },
    sections: [
      {
        heading: "Summary",
        text: "I am Gemilang Romadhona Putra, a full-stack web developer and data engineer based in Depok, West Java. I graduated in Informatics from Universitas Gunadarma, building end-to-end web applications with Next.js, React, TypeScript, REST APIs, and PostgreSQL alongside AI-powered systems. I am a BNSP-certified Associate Data Engineer and a Lead Lab Assistant teaching SQL, database design, and web development."
      },
      {
        heading: "Approach",
        text: "On the frontend I care about visual hierarchy, interaction design, micro-interactions, accessibility and clean architecture. I use AI tools to explore, prototype and iterate faster, while the creative and engineering decisions stay mine."
      },
      {
        heading: "Quote",
        text: '"I turn "just make it work" into "wait this is actually beautiful", well, depends on how you look at it." - Lyra'
      }
    ]
  },
  {
    no: 2,
    name: "Lab Assistant, Informatics Laboratory (Contract)",
    period: "Aug 2025 - Now",
    status: "active",
    sections: [
      {
        heading: "Overview",
        text: "At the Informatics Laboratory of Universitas Gunadarma I teach the Database Systems practicum, covering SQL and database design, and work with the teaching team to improve how the course runs. I also plan and coordinate the practicum and the other assistants, including evaluation and reporting, and I keep the technical documentation, teaching materials and presentation decks up to date."
      },
      {
        heading: "Highlights",
        items: [
          "Teaches SQL and database design in the Database Systems practicum",
          "Plans and coordinates practicum sessions and the other assistants",
          "Wrote the Compilation Techniques learning module"
        ]
      }
    ]
  },
  {
    no: 3,
    name: "Team Manager, Gunadarma Esports (Contract)",
    period: "Aug 2023 - May 2025",
    status: "done",
    sections: [
      {
        heading: "Overview",
        text: "As team manager for Gunadarma Esports I kept the team on track by coordinating schedules, training plans and tournament preparation. I wrote progress reports, evaluations and documentation for leadership, and followed up on tasks and targets, resolving problems through structured communication."
      },
      {
        heading: "Highlights",
        items: [
          "Coordinated team schedules, training plans and tournament preparation",
          "Wrote progress reports and evaluations for leadership",
          "Followed up on tasks and targets across the team"
        ]
      }
    ]
  },
  {
    no: 4,
    name: "S1 Informatika, Universitas Gunadarma",
    period: "Sep 2022 - Aug 2026",
    status: "done",
    sections: [
      {
        heading: "Overview",
        text: "I studied Informatics at Universitas Gunadarma with a focus on web development, databases and artificial intelligence. My thesis is a Retrieval-Augmented Generation chatbot, Asisten Skripsi Informatika, built with Streamlit, LangChain, ChromaDB and Groq. I also wrote a scientific paper on a fire detection system based on a convolutional neural network (CNN) and YOLO."
      },
      {
        heading: "Highlights",
        items: [
          'Thesis: RAG chatbot "Asisten Skripsi Informatika"',
          "Scientific paper: fire detection with CNN and YOLO",
          "Focus: web development, databases and AI"
        ]
      }
    ]
  },
  {
    no: 5,
    name: "Associate Data Engineer (BNSP)",
    period: "Jul 2026 - Jun 2029",
    status: "active",
    sections: [
      {
        heading: "Overview",
        text: "A competency certification from Badan Nasional Sertifikasi Profesi (BNSP), issued through LSP Universitas Gunadarma for the Data Engineer Associate occupation in the Artificial Intelligence field. It covers seven SKKNI competency units, from designing and creating databases and using SQL to managing reference and master data, managing metadata, building data integrations and using data."
      },
      {
        heading: "Covers",
        items: [
          "Designing and creating databases",
          "Using SQL",
          "Managing reference and master data and metadata",
          "Data integration and data use"
        ]
      }
    ]
  },
  {
    no: 6,
    name: "LepKom Database Training",
    period: "Aug 2023 - Jun 2026",
    status: "done",
    sections: [
      {
        heading: "Overview",
        text: "Three database courses at Lembaga Pengembangan Komputerisasi (LepKom). I started with relational database concepts and DDL, DML and SELECT on MySQL, SQL Server and Oracle, moved on to conceptual data modeling and database design, and finished with advanced database systems covering relational mapping, advanced SQL, data integration, and database monitoring and reliability."
      },
      {
        heading: "Courses",
        items: [
          "Database Management System Basics (Aug 2023)",
          "Database Systems Fundamentals (Sep 2025)",
          "Advanced Database Systems (May - Jun 2026)"
        ]
      }
    ]
  }
];

export const CONTACT = {
  watermark: "MAIL",
  totalSlots: 4,
  items: [
    {
      id: "email",
      provider: "Email",
      value: "gemilangromadhona.p15@gmail.com",
      href: "mailto:gemilangromadhona.p15@gmail.com",
      accent: "#ea4335"
    },
    {
      id: "github",
      provider: "GitHub",
      value: "github.com/LyraCS",
      href: "https://github.com/LyraCS",
      accent: "#24292f"
    },
    {
      id: "linkedin",
      provider: "LinkedIn",
      value: "linkedin.com/in/gemilangromadhonaputra",
      href: "https://www.linkedin.com/in/gemilangromadhonaputra/",
      accent: "#0a66c2"
    }
  ]
};

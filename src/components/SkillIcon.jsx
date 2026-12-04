const ICON_MAP = {
  // Database & Data Engineering
  "Database Management": (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <path d="M5 6v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6V6" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <path d="M5 12v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6v-6" fill="none" stroke="currentColor" strokeWidth="1.9" />
    </>
  ),
  PostgreSQL: (
    <>
      <path
        d="M16.8 6.2c-1.1-1.3-3-1.8-4.8-1.4-1.8-.4-3.7.1-4.8 1.4-1.5 1.8-1.4 4.8-.2 6.8.7 1.2 1.8 1.9 2.9 2.2v3.6c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-2.2c.5.1 1 .1 1.5 0l1.1 2.2c.3.7 1.1 1 1.8.7.7-.3 1-1.1.7-1.8l-.8-1.7c.4.8.7 1.9.7 3.1 0 .7.5 1.2 1.2 1.2s1.2-.5 1.2-1.2c0-2.7-.9-4.7-2-6 .6-2 .4-4.5-1.3-5.9z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="9.6" cy="9.2" r="1" fill="currentColor" />
      <circle cx="14.4" cy="9.2" r="1" fill="currentColor" />
    </>
  ),
  "SQL (DDL, DML, Advanced Queries)": (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <text x="12" y="15.2" textAnchor="middle" fontSize="8.5" fontWeight="900" fontFamily="Rodin Pro, Montserrat, sans-serif" fill="currentColor">
        SQL
      </text>
    </>
  ),
  "Relational Database Design": (
    <>
      <rect x="3" y="4" width="7" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="4" width="7" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="8.5" y="14" width="7" height="6" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 7h4M6.5 10v2.5h5.5V14M17.5 10v2.5H12" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </>
  ),
  "Data Modeling": (
    <>
      <rect x="8.5" y="3" width="7" height="4.5" rx="1" fill="currentColor" />
      <rect x="3" y="15.5" width="7" height="4.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="15.5" width="7" height="4.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V11M6.5 15.5V11h11v4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  MySQL: (
    <>
      <path
        d="M4 16.5c2.2-4.8 6-8 10.6-8.3 2-.1 3.7.7 4.9 2.2-1.2.4-2.1 1-2.8 1.9.7 1.3.7 2.8 0 4.2-.8-1.4-2-2.2-3.5-2.2-1.8 0-3.3 1.1-4.5 2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="11.2" r="1" fill="currentColor" />
    </>
  ),
  "SQL Server": (
    <>
      <rect x="4" y="4" width="16" height="4.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="4" y="10" width="16" height="4.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="4" y="16" width="16" height="4.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="7" cy="6.25" r="0.9" fill="currentColor" />
      <circle cx="7" cy="12.25" r="0.9" fill="currentColor" />
      <circle cx="7" cy="18.25" r="0.9" fill="currentColor" />
    </>
  ),
  Oracle: (
    <rect x="3" y="7" width="18" height="10" rx="5" fill="none" stroke="currentColor" strokeWidth="2.8" />
  ),

  // Web & Frontend Development
  "Web Development": (
    <>
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 9.5h16M4 14.5h16" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </>
  ),
  "Frontend Web Development": (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 8.5h18M9.5 11.5L7 14l2.5 2.5M14.5 11.5L17 14l-2.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  React: (
    <>
      <circle cx="12" cy="12" r="2.1" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 12 12)" />
    </>
  ),
  JavaScript: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <text x="12.5" y="16.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="Rodin Pro, Montserrat, sans-serif" fill="currentColor">
        JS
      </text>
    </>
  ),
  TypeScript: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <text x="12" y="16.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fontFamily="Rodin Pro, Montserrat, sans-serif" fill="currentColor">
        TS
      </text>
    </>
  ),
  HTML5: (
    <>
      <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8.5 8.5h7M8.8 8.5l.4 3.8h5.6l-.4 3.2-2.4.8-2.4-.8-.2-1.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  CSS3: (
    <>
      <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8.2 8.5h7.6l-4.5 3.6h4.1l-.4 3.4-3 1-3-1-.2-1.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "Tailwind CSS": (
    <path
      d="M12 6.5c-2.6 0-4.2 1.3-4.8 3.9.96-1.3 2.1-1.8 3.4-1.5.74.18 1.27.72 1.86 1.32C13.42 11.2 14.52 12.3 17 12.3c2.6 0 4.2-1.3 4.8-3.9-.96 1.3-2.1 1.8-3.4 1.5-.74-.18-1.27-.72-1.86-1.32C15.58 7.6 14.48 6.5 12 6.5zM7 12.3c-2.6 0-4.2 1.3-4.8 3.9.96-1.3 2.1-1.8 3.4-1.5.74.18 1.27.72 1.86 1.32.96.98 2.06 2.08 4.54 2.08 2.6 0 4.2-1.3 4.8-3.9-.96 1.3-2.1 1.8-3.4 1.5-.74-.18-1.27-.72-1.86-1.32C10.58 13.4 9.48 12.3 7 12.3z"
      fill="currentColor"
    />
  ),

  // Programming & AI/ML
  Python: (
    <>
      <path
        d="M11.9 3.5c-3.1 0-2.9 1.35-2.9 1.35v1.4h3v.6H7.6S5 6.6 5 9.8c0 3.2 2.25 3.1 2.25 3.1H8.6v-1.5s-.07-2.25 2.2-2.25h3.5s2.1.03 2.1-2.05V5.15S16.7 3.5 11.9 3.5zm-1.7 1.15a.65.65 0 110 1.3.65.65 0 010-1.3z"
        fill="currentColor"
      />
      <path
        d="M12.1 20.5c3.1 0 2.9-1.35 2.9-1.35v-1.4h-3v-.6h4.4S19 17.4 19 14.2c0-3.2-2.25-3.1-2.25-3.1H15.4v1.5s.07 2.25-2.2 2.25H9.7s-2.1-.03-2.1 2.05v1.95s-.3 1.65 4.5 1.65zm1.7-1.15a.65.65 0 110-1.3.65.65 0 010 1.3z"
        fill="currentColor"
        opacity="0.82"
      />
    </>
  ),
  Java: (
    <>
      <path d="M6 12h9v4a4.5 4.5 0 01-9 0v-4z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 13h2a2 2 0 010 4h-2M5 20h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 8.5c0-1.2 1.2-1.5 1.2-2.8M12.5 8.5c0-1.2 1.2-1.5 1.2-2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  "Retrieval-Augmented Generation (RAG)": (
    <>
      <path d="M5 4.5h8l3.5 3.5v10.5H5V4.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="15.5" cy="15.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M17.8 17.8L20 20M8 10h5M8 13.5h3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  LangChain: (
    <>
      <path d="M10 13.5a4 4 0 005.6 0l2.4-2.4a4 4 0 00-5.6-5.6L11 6.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 10.5a4 4 0 00-5.6 0L6 12.9a4 4 0 005.6 5.6l1.4-1.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  ChromaDB: (
    <>
      <circle cx="9.5" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="14.5" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.9" />
    </>
  ),
  Streamlit: (
    <path
      d="M3.5 9.5L8.2 17.5h7.6l4.7-8-4.7 2.8L12 6.5l-3.8 5.8-4.7-2.8z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  ),
  Groq: (
    <path d="M13.5 3L6 13.5h5.2L10.5 21 18 10.5h-5.2L13.5 3z" fill="currentColor" />
  ),
  CNN: (
    <>
      <circle cx="5" cy="7" r="1.8" fill="currentColor" />
      <circle cx="5" cy="17" r="1.8" fill="currentColor" />
      <circle cx="12" cy="6" r="1.8" fill="currentColor" />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <circle cx="12" cy="18" r="1.8" fill="currentColor" />
      <circle cx="19" cy="12" r="2" fill="currentColor" />
      <path d="M6.8 7L10.2 6M6.8 7l3.4 5M6.8 17l3.4-5M6.8 17l3.4 1M13.8 6L17 12M13.8 12H17M13.8 18L17 12" stroke="currentColor" strokeWidth="1.3" />
    </>
  ),
  YOLO: (
    <>
      <path d="M4 8V5h3M17 5h3v3M4 16v3h3M17 19h3v-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
    </>
  ),

  // Tools & Practices
  "Git & GitHub": (
    <>
      <circle cx="7" cy="6.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="7" cy="17.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17" cy="9.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
      <path d="M7 8.7v6.6M17 11.7c0 3.2-2.2 4.3-10 4.3" fill="none" stroke="currentColor" strokeWidth="1.9" />
    </>
  ),
  "Technical Documentation": (
    <>
      <path d="M6 4h8l4 4v12H6V4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 11h6M9 14.5h6M9 18h4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  "Practicum Planning & Evaluation": (
    <>
      <rect x="5" y="5" width="14" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 3.5h6v3H9z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 13l2.3 2.3 4.7-4.8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "Team Coordination": (
    <>
      <circle cx="8.5" cy="9" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="15.8" cy="9.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 18.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2M14 14.7c2 .2 3.8 1.5 3.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  )
};

export default function SkillIcon({ name }) {
  const glyph = ICON_MAP[name];
  if (glyph) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {glyph}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 16" aria-hidden="true">
      <polygon points="4,4 16,4 13,13 1,13" />
      <polygon points="15,1 27,1 24,10 12,10" />
      <polygon points="24,6 35,6 32,14 21,14" />
    </svg>
  );
}

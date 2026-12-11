import { useEffect, useMemo, useRef, useState } from "react";
import { PROJECT_FILTERS, PROJECTS } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import projectsTvBg from "../assets/p4/projects-tv-bg.webp";
import decoFlowerRgb from "../assets/p4/deco-flower-rgb.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";

export default function ProjectsSection({ selectedId: controlledId, onSelectProject }) {
  const [headingRef, revealed] = useRevealOnScroll();
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [internalId, setInternalId] = useState(PROJECTS[0].id);
  const selectedId = controlledId ?? internalId;
  const setSelectedId = (id) => {
    setInternalId(id);
    onSelectProject?.(id);
  };
  const [modalProject, setModalProject] = useState(null);
  const lastTriggerRef = useRef(null);
  const modalCloseRef = useRef(null);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.category === activeFilter;
      if (!matchesFilter) return false;
      if (!normalized) return true;
      const stackMatch = project.stack.some((item) =>
        item.name.toLowerCase().includes(normalized)
      );
      return (
        project.name.toLowerCase().includes(normalized) ||
        project.summary.toLowerCase().includes(normalized) ||
        project.type.toLowerCase().includes(normalized) ||
        stackMatch
      );
    });
  }, [activeFilter, query]);

  const leadProject =
    filteredProjects.find((item) => item.id === selectedId) || filteredProjects[0] || null;

  const collageProjects = useMemo(() => {
    const others = filteredProjects.filter((item) => item.id !== leadProject?.id && item.screenshot);
    return (others.length >= 3 ? others : filteredProjects.filter((item) => item.screenshot)).slice(
      0,
      3
    );
  }, [filteredProjects, leadProject]);

  useEffect(() => {
    if (!modalProject) return undefined;
    modalCloseRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setModalProject(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalProject]);

  const openModal = (project, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setModalProject(project);
  };

  const closeModal = () => {
    setModalProject(null);
    lastTriggerRef.current?.focus();
  };

  const resetFilters = () => {
    setActiveFilter("all");
    setQuery("");
  };

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <img
        src={projectsTvBg}
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        loading="lazy"
        className="projects-section__bg"
      />
      <span className="p4-watermark p4-watermark--dark" aria-hidden="true">
        Projects
      </span>
      <img
        src={decoFlowerRgb}
        alt=""
        aria-hidden="true"
        width="220"
        height="220"
        loading="lazy"
        className="projects__flower-rgb p4-flower p4-flower--ccw-slow"
      />
      <img
        src={decoFlowerAmber}
        alt=""
        aria-hidden="true"
        width="140"
        height="140"
        loading="lazy"
        className="projects__flower-amber p4-flower p4-flower--cw-fast"
      />

      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow section-eyebrow--dark">Ch.01 // Featured Works</span>
            <h2
              ref={headingRef}
              id="projects-heading"
              className="section-title glitch-heading"
              data-revealed={revealed ? "true" : "false"}
            >
              Selected Projects
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: "44ch", color: "var(--color-text-light-muted)" }}>
            Production sites, full-stack web apps, and interactive front-end builds.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="filter-group" role="group" aria-label="Filter projects by category">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="filter-btn"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="search-field">
            <label htmlFor="project-search" className="search-field__label">
              Search stack or name
            </label>
            <input
              id="project-search"
              type="search"
              className="search-field__input"
              placeholder="e.g. React, Next.js, Supabase"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state" role="status">
            <p className="empty-state__title">No projects match that filter</p>
            <p style={{ margin: "0 0 1.25rem", color: "var(--color-text-light-muted)" }}>
              Try clearing the search query or switching back to all works.
            </p>
            <button type="button" className="btn btn--yellow" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-layout">
            {leadProject && (
              <article
                key={leadProject.id}
                className="project-lead content-pop"
                aria-label={`Featured: ${leadProject.name}`}
              >
                {leadProject.screenshot && (
                  <div className="project-shot-frame">
                    <img
                      src={leadProject.screenshot.src}
                      alt={leadProject.screenshot.alt}
                      width={leadProject.screenshot.width}
                      height={leadProject.screenshot.height}
                      loading="lazy"
                      className="project-shot-frame__img"
                    />
                    <span className="project-shot-badge" aria-hidden="true">
                      Live // Case #{leadProject.code}
                    </span>
                  </div>
                )}

                <div className="project-lead__meta">
                  <span>Case #{leadProject.code}</span>
                  <span>{leadProject.type}</span>
                </div>
                <h3 className="project-lead__title">{leadProject.name}</h3>
                <p className="project-lead__summary">{leadProject.summary}</p>
                <p className="project-lead__desc">{leadProject.description}</p>

                <ul className="stack-list" aria-label="Technologies used">
                  {leadProject.stack.map((tech) => (
                    <li key={tech.name} className="stack-chip">
                      {tech.name}
                    </li>
                  ))}
                </ul>

                <div className="hero__actions">
                  <button
                    type="button"
                    className="btn btn--p4-cyan"
                    onClick={(event) => openModal(leadProject, event.currentTarget)}
                  >
                    Inspect Stack Notes
                  </button>
                  {leadProject.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            )}

            <div className="project-roster-col">
              <div className="medallion-row" role="group" aria-label="Quick project medallion switcher">
                {filteredProjects.map((project) => {
                  const isSelected = leadProject?.id === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      className="medallion-btn"
                      aria-label={`Select ${project.name}`}
                      aria-current={isSelected ? "true" : undefined}
                      onClick={() => setSelectedId(project.id)}
                    >
                      {project.screenshot ? (
                        <img
                          src={project.screenshot.src}
                          alt=""
                          aria-hidden="true"
                          width="54"
                          height="54"
                          loading="lazy"
                          className="medallion-btn__img"
                        />
                      ) : (
                        <span>{project.code}</span>
                      )}
                    </button>
                  );
                })}
              </div>

              {collageProjects.length > 0 && (
                <div className="project-collage" aria-label="Quick preview switcher">
                  {collageProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      className="collage-thumb"
                      aria-label={`Preview ${project.name}`}
                      aria-current={leadProject?.id === project.id ? "true" : undefined}
                      onClick={() => setSelectedId(project.id)}
                    >
                      <img
                        src={project.screenshot.src}
                        alt={project.screenshot.alt}
                        width={project.screenshot.width}
                        height={project.screenshot.height}
                        loading="lazy"
                        className="collage-thumb__img"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="project-roster" role="list" aria-label="Project list">
                {filteredProjects.map((project) => {
                  const isSelected = leadProject?.id === project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      className="project-row"
                      aria-current={isSelected ? "true" : undefined}
                      onClick={() => setSelectedId(project.id)}
                    >
                      <span className="project-row__left">
                        <span className="project-row__code">{project.code}</span>
                        <span>
                          <span className="project-row__name">{project.name}</span>
                          <span className="project-row__type">{project.type}</span>
                        </span>
                      </span>
                      <span aria-hidden="true">{isSelected ? "Active" : "Select"}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {modalProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div className="modal-head">
              <div>
                <span className="section-eyebrow">Case #{modalProject.code}</span>
                <h3
                  id="modal-project-title"
                  className="project-lead__title"
                  style={{ marginTop: "0.35rem" }}
                >
                  {modalProject.name}
                </h3>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={closeModal}
              >
                Close
              </button>
            </div>

            {modalProject.screenshot && (
              <div className="project-shot-frame">
                <img
                  src={modalProject.screenshot.src}
                  alt={modalProject.screenshot.alt}
                  width={modalProject.screenshot.width}
                  height={modalProject.screenshot.height}
                  loading="lazy"
                  className="project-shot-frame__img"
                />
              </div>
            )}

            <p>{modalProject.description}</p>

            <h4 style={{ fontFamily: "var(--font-display)", marginBottom: "0.5rem" }}>
              Architecture &amp; Stack Breakdown
            </h4>
            <ul style={{ paddingLeft: "1.25rem", marginBottom: "1.5rem" }}>
              {modalProject.stack.map((tech) => (
                <li key={tech.name} style={{ marginBottom: "0.4rem" }}>
                  <strong>{tech.name}</strong>
                  {tech.note ? `: ${tech.note}` : ""}
                </li>
              ))}
            </ul>

            <div className="hero__actions">
              {modalProject.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

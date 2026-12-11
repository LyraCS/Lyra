import { useState } from "react";
import { SKILL_GROUPS } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import skillsBg from "../assets/p4/skills-bg.webp";
import decoFlowerInk from "../assets/p4/deco-flower-ink.svg";
import decoFlowerAmber from "../assets/p4/deco-flower-amber.svg";

export default function SkillsSection() {
  const [headingRef, revealed] = useRevealOnScroll();
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const [activeSkillName, setActiveSkillName] = useState(SKILL_GROUPS[0].skills[0].name);

  const activeGroup =
    SKILL_GROUPS.find((group) => group.id === activeGroupId) || SKILL_GROUPS[0];
  const activeSkill =
    activeGroup.skills.find((skill) => skill.name === activeSkillName) ||
    activeGroup.skills[0];

  const handleGroupChange = (group) => {
    setActiveGroupId(group.id);
    setActiveSkillName(group.skills[0].name);
  };

  return (
    <>
      <div className="scanline-band" aria-hidden="true" />
      <section id="skills" className="skills-section" aria-labelledby="skills-heading">
        <img
          src={skillsBg}
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          loading="lazy"
          className="section-bg-art section-bg-art--light"
        />
        <span className="p4-watermark" aria-hidden="true">
          Skills
        </span>

        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-eyebrow">Ch.02 // Capabilities</span>
              <h2
                ref={headingRef}
                id="skills-heading"
                className="section-title glitch-heading"
                data-revealed={revealed ? "true" : "false"}
              >
                <span className="p4-headline-strip">Skills &amp; Evidence</span>
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: "46ch", color: "var(--color-text-muted)" }}>
              Select a domain channel and inspect how each skill is applied in teaching,
              certifications, and shipped projects.
            </p>
          </div>

          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`tab-${group.id}`}
                aria-selected={activeGroup.id === group.id}
                aria-controls={`panel-${group.id}`}
                className="skills-tab"
                onClick={() => handleGroupChange(group)}
              >
                {group.code} // {group.label}
              </button>
            ))}
          </div>

          <div
            id={`panel-${activeGroup.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeGroup.id}`}
            className="skills-panel"
          >
            <div className="skills-list" role="group" aria-label={`${activeGroup.title} skills`}>
              {activeGroup.skills.map((skill) => (
                <button
                  key={skill.name}
                  type="button"
                  className="skill-item-btn"
                  aria-pressed={activeSkill.name === skill.name}
                  onClick={() => setActiveSkillName(skill.name)}
                >
                  <span>{skill.name}</span>
                  <span aria-hidden="true">
                    {activeSkill.name === skill.name ? "On Air" : "View"}
                  </span>
                </button>
              ))}
            </div>

            <div key={activeSkill.name} className="skill-detail-card content-pop" aria-live="polite">
              <span className="section-eyebrow">{activeGroup.title}</span>
              <h3 className="skill-detail-card__title">{activeSkill.name}</h3>
              <p style={{ margin: 0 }}>{activeSkill.note}</p>
            </div>
          </div>
        </div>

        <img
          src={decoFlowerAmber}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          className="skills__flower-amber p4-flower p4-flower--ccw-fast"
        />
        <img
          src={decoFlowerInk}
          alt=""
          aria-hidden="true"
          width="140"
          height="140"
          className="skills__flower-ink p4-flower p4-flower--ccw-slow"
        />
      </section>
    </>
  );
}

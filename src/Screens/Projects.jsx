import React, { useState } from "react";
import { SectionLabel } from "../App";
import { Colors } from "../Common/Colors";

const Projects = () => {
  const [hovered, setHovered] = useState(false);

  function ProjectCard({ num, title, desc, tech, href, dimmed }) {
    return (
      <a
        href={href || "#"}
        target="_blank"
        rel="noreferrer"
        style={{
          background: hovered ? Colors.GRAY2 : Colors.GRAY,
          padding: 48,
          position: "relative",
          overflow: "hidden",
          textDecoration: "none",
          color: Colors.WHITE,
          display: "block",
          minHeight: 280,
          transition: "background 0.3s",
          cursor: dimmed ? "default" : "pointer",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 11,
            letterSpacing: 3,
            color: Colors.RED,
            marginBottom: 24,
          }}
        >
          // {num}
        </div>
        {!dimmed && (
          <span
            style={{
              position: "absolute",
              top: 48,
              right: 48,
              fontSize: 22,
              color: Colors.RED,
              transition: "transform 0.3s",
              transform: hovered ? "translate(4px,-4px)" : "translate(0,0)",
            }}
          >
            ↗
          </span>
        )}
        <h3
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 48,
            lineHeight: 1,
            marginBottom: 16,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 14,
            color: Colors.MUTED,
            lineHeight: 1.75,
            maxWidth: 360,
          }}
        >
          {desc}
        </p>
        <div
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}
        >
          {tech.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10,
                letterSpacing: 2,
                textTransform: "uppercase",
                background: "rgba(230,48,35,0.12)",
                color: Colors.RED,
                padding: "4px 12px",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </a>
    );
  }

  return (
    <section
      id="projects"
      style={{ padding: "100px 56px", background: Colors.BLACK }}
    >
      <SectionLabel>Projects</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
        <ProjectCard
          num="01"
          title="OpenAI App"
          href="https://github.com/Sobanraj10/OpenAIApp"
          desc="A mobile application powered by OpenAI APIs. Bringing large language models into a native mobile experience with clean UX and smart integrations."
          tech={["Mobile", "OpenAI", "AI"]}
        />
        <ProjectCard
          num="02"
          title="More Coming"
          dimmed
          desc="New projects are in the works. Check back soon or reach out directly to discuss what we can build together."
          tech={["In Progress"]}
        />
      </div>
    </section>
  );
};

export default Projects;

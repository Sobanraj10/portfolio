import React from "react";
import { SectionLabel } from "../App";
import { Colors } from "../Common/Colors";

const SERVICES = [
  {
    num: "01",
    title: "Mobile App Development",
    tags: ["React Native", "iOS", "Android", "Cross-Platform"],
    desc: "Building polished, performant mobile applications that users love. From UI design integration to API wiring — end-to-end ownership on every build.",
  },
  {
    num: "02",
    title: "Software Engineering",
    tags: ["Backend", "APIs", "Architecture"],
    desc: "Designing robust software systems with clean architecture. APIs, databases, integrations — built to scale and easy to maintain.",
  },
  {
    num: "03",
    title: "AI Integration",
    tags: ["OpenAI", "LLM Apps", "Automation"],
    desc: "Integrating AI capabilities into mobile and web products. From OpenAI-powered features to intelligent automation pipelines.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      style={{ padding: "100px 56px", background: Colors.GRAY }}
    >
      <SectionLabel>What I Do</SectionLabel>
      {SERVICES.map((s, i) => (
        <div
          key={i}
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            padding: "52px 0",
            display: "grid",
            gridTemplateColumns: "110px 1fr 1fr",
            gap: 40,
            alignItems: "start",
            ...(i === SERVICES.length - 1
              ? { borderBottom: "1px solid rgba(255,255,255,0.07)" }
              : {}),
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 72,
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.1)",
              lineHeight: 1,
            }}
          >
            {s.num}
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: 1,
                paddingTop: 8,
              }}
            >
              {s.title}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 20,
              }}
            >
              {s.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 11,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: Colors.MUTED,
                    border: "1px solid rgba(255,255,255,0.1)",
                    padding: "6px 14px",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div
            style={{
              fontSize: 14,
              color: Colors.MUTED,
              lineHeight: 1.85,
              paddingTop: 12,
            }}
          >
            {s.desc}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;

import React, { useEffect, useRef, useState } from "react";
import { SectionLabel } from "../App";
import { Colors } from "../Common/Colors";

const About = () => {
  const [filled, setFilled] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setFilled(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  function SkillBar({ label, pct }) {
    return (
      <div
        ref={ref}
        style={{ display: "flex", flexDirection: "column", gap: 8 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 12,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: Colors.MUTED,
          }}
        >
          <span>{label}</span>
          <span>{pct}%</span>
        </div>
        <div style={{ height: 2, background: "rgba(255,255,255,0.08)" }}>
          <div
            style={{
              height: "100%",
              background: Colors.RED,
              width: filled ? `${pct}%` : 0,
              transition: "width 1.2s cubic-bezier(.16,1,.3,1)",
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <section
      id="about"
      style={{ padding: "100px 56px", background: Colors.GRAY }}
    >
      <SectionLabel>About</SectionLabel>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 160,
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.05)",
              lineHeight: 1,
              marginBottom: -60,
            }}
          >
            JR
          </div>
          <h2
            style={{
              fontFamily: "'Barlow', sans-serif",
              fontWeight: 300,
              fontSize: 36,
              lineHeight: 1.2,
              marginBottom: 24,
            }}
          >
            Developer.
            <br />
            <span style={{ color: Colors.RED, fontWeight: 600 }}>
              Bike Traveller.
            </span>
            <br />
            Problem Solver.
          </h2>
          <p style={{ fontSize: 14, color: Colors.MUTED, lineHeight: 1.9 }}>
            Based in Chennai, I specialize in mobile development and software
            engineering. I care about writing clean code that ships fast and
            works reliably — no fluff, just results.
          </p>
          <div
            style={{
              marginTop: 40,
              padding: 28,
              borderLeft: `2px solid ${Colors.RED}`,
              background: "rgba(230,48,35,0.05)",
            }}
          >
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 10,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: Colors.RED,
                marginBottom: 8,
              }}
            >
              // Passion
            </div>
            <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.5 }}>
              When I'm not coding, I'm on the road — exploring new routes on two
              wheels. Bike trips teach clarity of thought that I bring straight
              back to the screen.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <SkillBar label="Mobile Development" pct={90} />
          <SkillBar label="Software Engineering" pct={85} />
          <SkillBar label="AI / OpenAI Integration" pct={80} />
          <SkillBar label="API Design" pct={82} />
          <SkillBar label="UI / UX Thinking" pct={75} />
        </div>
      </div>
    </section>
  );
};

export default About;

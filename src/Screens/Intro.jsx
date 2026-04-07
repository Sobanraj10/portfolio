import React from "react";
import { SectionLabel } from "../App";
import { Colors } from "../Common/Colors";

const Intro = () => {
  const RED = "#E63023";
  const BLACK = "#0a0a0a";
  const WHITE = "#f5f5f0";
  const MUTED = "#777";
  const GRAY = "#141414";
  const GRAY2 = "#1e1e1e";

  return (
    <section
      id="intro"
      style={{ padding: "100px 56px", background: Colors.BLACK }}
    >
      <SectionLabel>Intro</SectionLabel>
      <h2
        style={{
          fontFamily: "'Barlow', sans-serif",
          fontWeight: 300,
          fontSize: "clamp(26px, 4vw, 50px)",
          lineHeight: 1.15,
          maxWidth: 860,
        }}
      >
        I build{" "}
        <span style={{ color: Colors.RED, fontWeight: 600 }}>
          mobile apps and software
        </span>{" "}
        that are clean, fast, and built to last. From concept to launch —
        focused on execution that matters.
      </h2>
      <div style={{ maxWidth: 420, marginLeft: "auto", marginTop: 48 }}>
        <p style={{ fontSize: 14, color: Colors.MUTED, lineHeight: 1.9 }}>
          Turning ideas into real, functional products. Whether it's a mobile
          app or a full-stack solution, I bring sharp decisions and fast
          execution to every project.
        </p>
        <a
          href="#projects"
          style={{
            display: "inline-block",
            marginTop: 32,
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 12,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: Colors.WHITE,
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.2)",
            padding: "14px 32px",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = Colors.RED;
            e.target.style.borderColor = Colors.RED;
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.borderColor = "rgba(255,255,255,0.2)";
          }}
        >
          See my Work
        </a>
      </div>
    </section>
  );
};

export default Intro;

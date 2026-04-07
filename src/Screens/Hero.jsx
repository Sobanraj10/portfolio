import React from "react";

const RED = "#E63023";
const BLACK = "#0a0a0a";

const WHITE = "#f5f5f0";
const MUTED = "#777";

const Hero = () => {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 600,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        overflow: "hidden",
        background: "#0d0d0d",
      }}
    >
      {/* grid texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* red accent slab */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "42%",
          height: "100%",
          background: "rgba(230,48,35,0.04)",
          clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />
      {/* vertical social rail */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          animation: "fadeIn 1.2s 0.6s both",
        }}
      >
        {[
          {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/sobanraj10/",
          },
          { label: "GitHub", href: "https://github.com/Sobanraj10" },
          { label: "Email", href: "mailto:sobandev10@gmail.com" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: MUTED,
              textDecoration: "none",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = RED)}
            onMouseLeave={(e) => (e.target.style.color = MUTED)}
          >
            {label}
          </a>
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 2, padding: "0 56px 64px" }}>
        <div
          className="fade-up"
          style={{
            animationDelay: "0.1s",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 12,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: RED,
            marginBottom: 8,
          }}
        >
          // Software Developer
        </div>
        <h1
          className="fade-up"
          style={{
            animationDelay: "0.2s",
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(72px, 14vw, 160px)",
            lineHeight: 0.88,
            color: WHITE,
            letterSpacing: -1,
          }}
        >
          Sobanraj
        </h1>
        <p
          className="fade-up"
          style={{
            animationDelay: "0.35s",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(18px, 2.5vw, 32px)",
            color: MUTED,
            marginTop: 16,
            letterSpacing: 1,
          }}
        >
          // <span style={{ color: WHITE }}>Mobile App Developer</span> &amp;
          Software Engineer
        </p>
      </div>
    </section>
  );
};

export default Hero;

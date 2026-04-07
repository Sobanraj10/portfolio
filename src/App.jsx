import { useState, useEffect, useRef } from "react";
import Intro from "./Screens/Intro";
import Services from "./Screens/Services";
import Footer from "./Screens/Footer";
import Contact from "./Screens/Contact";
import About from "./Screens/About";
import Hero from "./Screens/Hero";
import Projects from "./Screens/Projects";

const RED = "#E63023";
const BLACK = "#0a0a0a";

const WHITE = "#f5f5f0";
const MUTED = "#777";

/* ── Reusable section label ── */
export const SectionLabel = ({ children, center }) => (
  <div
    style={{
      fontFamily: "'Barlow Condensed', sans-serif",
      fontSize: 11,
      letterSpacing: 4,
      textTransform: "uppercase",
      color: RED,
      marginBottom: 56,
      display: "flex",
      alignItems: "center",
      gap: 10,
      justifyContent: center ? "center" : "flex-start",
    }}
  >
    <span style={{ color: RED }}>//</span> {children}
  </div>
);

/* ── Nav ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const link = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 13,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: MUTED,
    textDecoration: "none",
    transition: "color 0.2s",
  };
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 56px",
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.06)"
          : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
    >
      <span
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 13,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: MUTED,
        }}
      >
        © Sobanraj
      </span>
      <div style={{ display: "flex", gap: 40 }}>
        {["projects", "about", "contact"].map((s) => (
          <a
            key={s}
            href={`#${s}`}
            style={link}
            onMouseEnter={(e) => (e.target.style.color = WHITE)}
            onMouseLeave={(e) => (e.target.style.color = MUTED)}
          >
            {s}
          </a>
        ))}
      </div>
    </nav>
  );
}

const App = () => {
  console.log("from app");

  return (
    <>
      <style>{styles.global}</style>
      <Nav />
      <Hero />
      <Intro />
      <Services />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

export default App;

const styles = {
  global: `
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@400;600;700&display=swap');
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { background: ${BLACK}; color: ${WHITE}; font-family: 'Barlow', sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${BLACK}; }
    ::-webkit-scrollbar-thumb { background: ${RED}; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(40px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes lineGrow {
      from { width: 0; } to { width: 100%; }
    }
    .fade-up { animation: fadeUp 0.8s cubic-bezier(.16,1,.3,1) both; }
    .fade-in { animation: fadeIn 0.6s ease both; }
  `,
};

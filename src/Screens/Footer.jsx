import React from "react";
import { Colors } from "../Common/Colors";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "24px 56px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: Colors.BLACK,
      }}
    >
      <p
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 11,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: Colors.MUTED,
        }}
      >
        © 2025 Sobanraj — Software Developer
      </p>
      <p
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 11,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: Colors.MUTED,
        }}
      >
        Chennai, Tamil Nadu, India
      </p>
    </footer>
  );
};

export default Footer;

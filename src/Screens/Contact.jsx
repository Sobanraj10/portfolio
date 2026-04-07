import React, { useState } from "react";
import { SectionLabel } from "../App";
import { Colors } from "../Common/Colors";

const Contact = () => {
  const [hovered, setHovered] = useState(false);

  const CONTACT_LINKS = [
    {
      label: "soban@gmail.com",
      href: "mailto:soban@gmail.com",
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    },
    {
      label: "+91 6382605159",
      href: "tel:+919100000000",
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sobanraj10/",
      icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z",
    },
    {
      label: "GitHub",
      href: "https://github.com/Sobanraj10",
      icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22",
    },
  ];

  const ContactLink = () => {
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 13,
        letterSpacing: 2,
        textTransform: "uppercase",
        color: hovered ? Colors.WHITE : Colors.MUTED,
        textDecoration: "none",
        padding: "12px 0",
        borderBottom: `1px solid ${hovered ? Colors.RED : "transparent"}`,
        transition: "all 0.2s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={icon} />
      </svg>
      {label}
    </a>;
  };
  return (
    <section
      id="contact"
      style={{
        padding: "100px 56px",
        background: Colors.BLACK,
        textAlign: "center",
      }}
    >
      <SectionLabel center>Contact</SectionLabel>
      <h2
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(60px, 10vw, 120px)",
          lineHeight: 0.9,
          marginBottom: 56,
          color: Colors.WHITE,
        }}
      >
        Let's
        <br />
        <span style={{ color: Colors.RED }}>Build</span>
        <br />
        Together.
      </h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 40,
          flexWrap: "wrap",
        }}
      >
        {CONTACT_LINKS.map(({ label, href, icon }) => (
          <ContactLink key={label} label={label} href={href} icon={icon} />
        ))}
      </div>
    </section>
  );
};

export default Contact;

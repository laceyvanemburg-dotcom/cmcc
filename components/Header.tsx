"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Available Calves", "/available-calves"],
  ["Available Lambs", "/available-lambs"],
  ["Herd", "/herd"],
  ["Flock", "/flock"],
  ["About Us", "/about"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Cow Mountain Cattle Co home" onClick={() => setMenuOpen(false)}>
        <span>Cow Mountain</span>
        <b>Cattle Co</b>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <button
        className="mobile-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <Link className="header-inquiry" href="mailto:cowmtncattleco@gmail.com?subject=CMCC%20Inquiry">Inquire</Link>
      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}

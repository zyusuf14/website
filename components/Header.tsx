"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header">

        <Link href="/" className="logo">
          <Image
  src="/logosx.jpg"
  alt="EventStack"
  width={130}
  height={220}
  priority
  style={{
    width: "90px",
    height: "90px",
  }}
/>
          
        </Link>

        <button
          className="menuButton"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </header>

      <nav className={`sideMenu ${menuOpen ? "open" : ""}`}>

        <Link href="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link href="/services" onClick={() => setMenuOpen(false)}>
          Services
        </Link>

        <Link href="/how-it-works" onClick={() => setMenuOpen(false)}>
          How It Works
        </Link>

        <Link href="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

      </nav>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
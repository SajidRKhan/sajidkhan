"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <header className="site-header">
      <nav className="portfolio-container navbar" aria-label="Main navigation">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">sk<span>.</span></span>
          <span className="brand-name">Sajid Khan</span>
        </Link>
        <div className="nav-links">
          {navigation.map(item => <Link key={item.label} href={item.href}>{item.label}</Link>)}
        </div>
        <Link className="nav-cta" href="/#contact">Let&apos;s talk <span aria-hidden="true">↗</span></Link>
        <button className="mobile-menu" type="button" aria-expanded={open} aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span className={open ? "menu-cross" : ""} /><span className={open ? "menu-cross" : ""} />
        </button>
      </nav>
      {open && <div id="mobile-navigation" className="mobile-nav portfolio-container">
        {navigation.map(item => <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}<span aria-hidden="true">↗</span></Link>)}
      </div>}
    </header>
  );
}

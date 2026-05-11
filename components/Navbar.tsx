"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => {
      // window.scrollY iOS Safari par unreliable — dono check karo
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      if (scrollY > 60) {
        nav?.classList.add("scrolled");
      } else {
        nav?.classList.remove("scrolled");
      }
    };
    // scroll event dono par lagao — iOS Safari ke liye
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav id="nav">
        <Link
          className="nav-logo"
          href="/"
          style={{ display: "flex", alignItems: "center" }}
        >
          <img
            src="/logo.png"
            alt="Ali Turab"
            width={40}
            height={40}
            style={{ borderRadius: "50%", marginRight: 8, flexShrink: 0 }}
          />
          <span>Ali</span>&nbsp;Turab
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          <li><a href="/#work">Work</a></li>
          <li><a href="/#about">About</a></li>
          <li><a href="/#skills">Skills</a></li>
          <li>
            <a
              href="mailto:aliturab4vu@gmail.com"
              className="nav-cta"
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              Let&apos;s talk
              <ArrowRight size={15} />
            </a>
          </li>
        </ul>

        {/* Hamburger — type="button" zaroori hai iOS Safari ke liye */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="hamburger-btn"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="mobile-overlay">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="mobile-close-btn"
          >
            <X size={22} />
          </button>

          <ul className="mobile-nav-list">
            {[
              { label: "Work", href: "/#work" },
              { label: "About", href: "/#about" },
              { label: "Skills", href: "/#skills" },
            ].map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={closeMenu} className="mobile-nav-link">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:aliturab4vu@gmail.com"
                onClick={closeMenu}
                className="mobile-nav-cta"
              >
                Let&apos;s talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}

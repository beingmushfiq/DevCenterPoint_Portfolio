"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Work",         href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "About",        href: "#about" },
];

function scrollTo(href: string) {
  const target = document.querySelector(href);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Nav() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      {/* ── Sticky header ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          padding: scrolled ? "0.875rem 0" : "1.5rem 0",
          transition: "padding 0.55s var(--ease-out-expo)",
        }}
      >
        {/* Backdrop */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: scrolled ? "var(--nav-backdrop)" : "transparent",
            backdropFilter: scrolled ? "blur(18px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(18px)" : "none",
            borderBottom: scrolled ? "1px solid var(--nav-border)" : "none",
            transition: "all 0.55s var(--ease-out-expo)",
          }}
        />

        <nav
          className="container-site relative flex items-center justify-between"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLink(e, "#hero")}
            aria-label="DevCenterPoint — Home"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.875rem",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: "var(--nav-text-hover)",
              textDecoration: "none",
            }}
          >
            DEV CENTER POINT
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-10" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => handleLink(e, link.href)}
                  className="text-label"
                  style={{
                    fontSize: "0.6875rem",
                    color: "var(--nav-text)",
                    textDecoration: "none",
                    transition: "color 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "var(--nav-text-hover)";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = "var(--nav-text)";
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Contact + ThemeToggle */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#contact"
              onClick={(e) => handleLink(e, "#contact")}
              className="text-label"
              style={{
                fontSize: "0.6875rem",
                color: "var(--nav-text)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.375rem",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.color = "var(--nav-text-hover)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.color = "var(--nav-text)";
              }}
            >
              <span>Contact</span>
              <span style={{ display: "inline-block" }}>→</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              className="flex flex-col gap-1.25 w-8 h-8 items-center justify-center"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              style={{ background: "none", border: "none", padding: 0 }}
            >
              <span
                style={{
                  display: "block",
                  width: "18px",
                  height: "1px",
                  background: "var(--nav-text-hover)",
                  transition: "transform 0.4s var(--ease-out-expo)",
                  transform: mobileOpen ? "translateY(3px) rotate(45deg)" : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "18px",
                  height: "1px",
                  background: "var(--nav-text-hover)",
                  transition: "transform 0.4s var(--ease-out-expo)",
                  transform: mobileOpen ? "translateY(-3px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile overlay ── */}
      <div
        className="fixed inset-0 z-40 lg:hidden flex flex-col"
        style={{
          background: "var(--theme-bg)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
          transition: "opacity 0.45s var(--ease-out-expo)",
        }}
        aria-hidden={!mobileOpen}
      >
        <div className="container-site flex flex-col justify-center h-full">
          <nav role="navigation" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link, i) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2.25rem, 7vw, 4.5rem)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      lineHeight: 1.05,
                      color: "var(--theme-text-muted)",
                      textDecoration: "none",
                      padding: "0.25rem 0",
                      opacity: mobileOpen ? 1 : 0,
                      transform: mobileOpen ? "none" : "translateY(20px)",
                      transition: `opacity 0.6s var(--ease-out-expo) ${i * 70}ms, transform 0.6s var(--ease-out-expo) ${i * 70}ms, color 0.2s ease`,
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "var(--theme-text)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "var(--theme-text-muted)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            style={{
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid var(--theme-border)",
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? "none" : "translateY(16px)",
              transition: "all 0.6s var(--ease-out-expo) 280ms",
            }}
          >
            <p
              className="text-label"
              style={{ color: "var(--theme-text-muted)", fontSize: "0.5625rem", marginBottom: "0.5rem" }}
            >
              DIRECT INQUIRY
            </p>
            <a
              href="mailto:contact@devcenterpoint.com"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 500,
                color: "var(--theme-text-dim)",
                textDecoration: "none",
              }}
            >
              contact@devcenterpoint.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

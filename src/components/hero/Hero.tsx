"use client";

import { useEffect, useRef } from "react";
import SystemMap from "./SystemMap";

export default function Hero() {
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef   = useRef<HTMLParagraphElement>(null);
  const metaRef  = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  /* ── GSAP cinematic entrance ── */
  useEffect(() => {
    async function initAnim() {
      try {
        const { gsap } = await import("@/lib/gsap");

        gsap.set(
          [line1Ref.current, line2Ref.current, subRef.current, metaRef.current],
          { opacity: 0, y: 36 }
        );

        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .to(line1Ref.current, { opacity: 1, y: 0, duration: 1.3 }, 0.25)
          .to(line2Ref.current, { opacity: 1, y: 0, duration: 1.3 }, 0.45)
          .to(subRef.current,   { opacity: 1, y: 0, duration: 1.1 }, 0.75)
          .to(metaRef.current,  { opacity: 1, y: 0, duration: 0.9 }, 1.05);
      } catch {
        [line1Ref, line2Ref, subRef, metaRef].forEach((r) => {
          if (r.current) {
            r.current.style.opacity = "1";
            r.current.style.transform = "none";
          }
        });
      }
    }
    initAnim();
  }, []);

  /* ── Scroll-driven vignette intensity ── */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const vigRef = el.querySelector<HTMLDivElement>("[data-vignette]");
    if (!vigRef) return;

    const onScroll = () => {
      const scrolled = window.scrollY / (window.innerHeight * 0.8);
      vigRef.style.opacity = String(1 - scrolled * 0.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "var(--theme-bg)" }}
      aria-label="Hero section"
    >
      {/* Architectural visualization */}
      <div
        className="absolute inset-0 z-0"
        style={{ opacity: 0.72 }}
        aria-hidden="true"
      >
        <SystemMap />
      </div>

      {/* Grid texture */}
      <div
        className="absolute inset-0 z-0 bg-grid-fine pointer-events-none"
        aria-hidden="true"
        style={{ opacity: "var(--grid-opacity, 1)" }}
      />

      {/* Radial vignette */}
      <div
        data-vignette
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 25%, var(--theme-bg) 100%)",
          opacity: 0.65,
        }}
        aria-hidden="true"
      />

      {/* Hero content */}
      <div
        className="container-site relative z-10"
        style={{ paddingTop: "6rem", paddingBottom: "6rem" }}
      >
        <div>
          <h1
            className="text-display-hero"
            style={{ color: "var(--theme-text)", marginBottom: "2.5rem" }}
            aria-label="We engineer digital products"
          >
            {/* Line 1 — solid */}
            <span ref={line1Ref} className="block" style={{ opacity: 0 }}>
              WE ENGINEER
            </span>

            {/* Line 2 — outline */}
            <span
              ref={line2Ref}
              className="block"
              style={{
                opacity: 0,
                WebkitTextStroke: "1.5px var(--hero-outline, rgba(255,255,255,0.85))",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              DIGITAL PRODUCTS.
            </span>
          </h1>

          <p
            ref={subRef}
            className="text-body"
            style={{
              opacity: 0,
              color: "var(--theme-text-dim)",
              maxWidth: "34rem",
              marginBottom: "3.5rem",
            }}
          >
            Software, systems and experiences built
            <br />
            around real-world complexity.
          </p>

          {/* Bottom meta row */}
          <div
            ref={metaRef}
            className="flex items-center gap-8"
            style={{ opacity: 0 }}
          >
            <a
              href="#work"
              className="flex items-center gap-3"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{ textDecoration: "none" }}
              onMouseEnter={(e) => {
                const span = e.currentTarget.querySelector("span:last-child") as HTMLElement;
                if (span) span.style.color = "var(--theme-text)";
              }}
              onMouseLeave={(e) => {
                const span = e.currentTarget.querySelector("span:last-child") as HTMLElement;
                if (span) span.style.color = "var(--theme-text-muted)";
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "2rem",
                  height: "1px",
                  backgroundColor: "var(--theme-text-dim)",
                  opacity: 0.5,
                }}
              />
              <span
                className="text-label"
                style={{
                  fontSize: "0.6875rem",
                  color: "var(--theme-text-muted)",
                  transition: "color 0.25s ease",
                }}
              >
                View work
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom strip — metadata bar */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{ borderTop: "1px solid var(--theme-border)" }}
      >
        <div className="container-site flex items-center justify-between py-4">
          <span
            className="text-label"
            style={{ fontSize: "0.5625rem", color: "var(--theme-text-muted)" }}
          >
            DIGITAL PRODUCT COMPANY
          </span>

          <div
            className="animate-scroll-tick"
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              backgroundColor: "var(--dcp-blue)",
              opacity: 0.7,
            }}
          />

          <span
            className="text-label"
            style={{ fontSize: "0.5625rem", color: "var(--theme-text-muted)" }}
          >
            DHAKA, BANGLADESH
          </span>
        </div>
      </div>

      {/* Light-mode outline var override */}
      <style>{`
        [data-theme="light"] #hero {
          --hero-outline: rgba(0,15,38,0.75);
        }
        [data-theme="dark"] #hero {
          --hero-outline: rgba(255,255,255,0.85);
        }
      `}</style>
    </section>
  );
}

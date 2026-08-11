"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const METRICS = [
  { value: "12+", label: "Production systems shipped" },
  { value: "5",   label: "Industry verticals served" },
  { value: "3+",  label: "Years building products" },
];

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const lineRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function initLine() {
      try {
        const { gsap, ScrollTrigger } = await import("@/lib/gsap");
        void ScrollTrigger;
        if (!lineRef.current) return;
        gsap.from(lineRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
          ease: "power3.out",
          duration: 1.6,
          scrollTrigger: { trigger: lineRef.current, start: "top 80%", once: true },
        });
      } catch { /* silent */ }
    }
    initLine();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-grid-fine-light"
      style={{ backgroundColor: "var(--theme-alt-bg)" }}
      aria-labelledby="about-headline"
    >
      {/* Scoped outline variable */}
      <style>{`
        [data-theme="dark"]  #about { --about-outline: rgba(255,255,255,0.32); }
        [data-theme="light"] #about { --about-outline: rgba(0,15,38,0.32);    }
      `}</style>

      <div className="container-site">

        {/* Section marker */}
        <div
          data-reveal
          className="text-label"
          style={{
            fontSize: "0.5625rem",
            color: "var(--theme-alt-text-muted)",
            marginBottom: "1.5rem",
          }}
        >
          ABOUT
        </div>

        {/* Animated rule */}
        <div
          ref={lineRef}
          style={{ height: "1px", background: "var(--theme-alt-border)", marginBottom: "3.5rem" }}
        />

        {/* ── Full-width headline ─────────────────────────────────── */}
        <div data-reveal style={{ marginBottom: "4rem" }}>
          <h2
            id="about-headline"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.75rem, 5.5vw, 6.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              color: "var(--theme-alt-text)",
            }}
          >
            <span style={{ display: "block" }}>SERIOUS BUILDERS.</span>
            <span
              style={{
                display: "block",
                marginTop: "0.08em",
                WebkitTextStroke: "1.5px var(--about-outline)",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              NOT AN AGENCY.
            </span>
          </h2>
        </div>

        {/* ── Two-column body ─────────────────────────────────────── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Body text */}
          <div className="lg:col-span-6" data-reveal style={{ transitionDelay: "80ms" }}>
            <p
              className="text-body"
              style={{ color: "var(--theme-alt-text-dim)", marginBottom: "1.5rem" }}
            >
              DevCenterPoint is a small, rigorous team that designs and engineers
              software products. We don&apos;t sub-contract. We don&apos;t hand you a
              template and call it a product. Every system we ship is built from a
              clear architecture and a genuine understanding of the problem it solves.
            </p>
            <p className="text-body" style={{ color: "var(--theme-alt-text-dim)" }}>
              Our work spans healthcare infrastructure, e-commerce operations,
              enterprise resource systems, and AI-powered tools. If there&apos;s a
              real-world problem that needs a serious technical answer, that&apos;s
              the work we do.
            </p>
          </div>

          {/* Right: Metrics + Location */}
          <div className="lg:col-span-6 flex flex-col gap-8">

            {/* Metrics */}
            <div
              data-reveal
              className="grid grid-cols-3 gap-6"
              style={{
                transitionDelay: "140ms",
                borderTop: "1px solid var(--theme-alt-border)",
                paddingTop: "2rem",
              }}
            >
              {METRICS.map((m) => (
                <div key={m.value}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      color: "var(--theme-alt-text)",
                      lineHeight: 1,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {m.value}
                  </div>
                  <p
                    className="text-label"
                    style={{ fontSize: "0.5625rem", color: "var(--theme-alt-text-muted)" }}
                  >
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Location strip */}
            <div
              data-reveal
              style={{
                transitionDelay: "200ms",
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                borderTop: "1px solid var(--theme-alt-border)",
                paddingTop: "1.75rem",
              }}
            >
              <div>
                <p
                  className="text-label"
                  style={{
                    fontSize: "0.5625rem",
                    color: "var(--theme-alt-text-muted)",
                    marginBottom: "0.375rem",
                  }}
                >
                  BASED IN
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    color: "var(--theme-alt-text-dim)",
                  }}
                >
                  Dhaka, Bangladesh
                </p>
              </div>
              <div
                style={{
                  width: "1px",
                  height: "2rem",
                  background: "var(--theme-alt-border)",
                }}
              />
              <div>
                <p
                  className="text-label"
                  style={{
                    fontSize: "0.5625rem",
                    color: "var(--theme-alt-text-muted)",
                    marginBottom: "0.375rem",
                  }}
                >
                  OPERATES
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    color: "var(--theme-alt-text-dim)",
                  }}
                >
                  Globally Remote
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

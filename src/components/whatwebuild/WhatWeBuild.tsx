"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// ─── Category data ────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: "software",
    label: "SOFTWARE",
    description:
      "End-to-end application development. From architecture to deployment — products designed for scale from day one.",
  },
  {
    id: "ai",
    label: "AI",
    description:
      "Intelligent systems with explainability. Machine learning models, automated decision engines, and data pipelines.",
  },
  {
    id: "commerce",
    label: "COMMERCE",
    description:
      "Commerce infrastructure at scale. Order management, inventory systems, payment flows, and merchant operations.",
  },
  {
    id: "healthcare",
    label: "HEALTHCARE",
    description:
      "Clinical workflow systems. Patient management, queue systems, real-time department coordination.",
  },
  {
    id: "automation",
    label: "AUTOMATION",
    description:
      "Workflow automation and integration. Connected systems that reduce overhead across business operations.",
  },
  {
    id: "enterprise",
    label: "ENTERPRISE",
    description:
      "Enterprise-grade platforms. CRM, ERP, fleet management — systems built for organizational complexity.",
  },
];

// ─── SVG Environment per category ────────────────────────────────────────────
function EnvironmentVisual({ id }: { id: string }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      {id === "software" && (
        <>
          {/* App shell frame */}
          <rect x="40" y="24" width="560" height="352" rx="3" stroke="var(--svg-stroke)" strokeWidth="1" />
          {/* Nav bar */}
          <rect x="40" y="24" width="560" height="44" fill="var(--svg-fill-base)" />
          <rect x="60" y="40" width="80" height="12" rx="2" fill="var(--svg-text)" />
          <rect x="470" y="40" width="44" height="12" rx="2" fill="rgba(46,74,249,0.5)" />
          <rect x="524" y="40" width="60" height="12" rx="2" fill="rgba(46,74,249,0.9)" />
          {/* Sidebar */}
          <rect x="40" y="68" width="148" height="308" fill="var(--svg-fill-base)" />
          <line x1="188" y1="68" x2="188" y2="376" stroke="var(--svg-stroke)" strokeWidth="1" />
          {[0,1,2,3,4,5,6].map((i) => (
            <rect key={i} x="56" y={88 + i * 34} width="116" height="10" rx="2"
              fill={i === 1 ? "var(--svg-accent-fill)" : "var(--svg-fill-hover)"} />
          ))}
          {/* Main content */}
          <rect x="204" y="84" width="380" height="36" rx="2" fill="var(--svg-fill-base)" />
          {[0,1,2,3].map((i) => (
            <rect key={i} x="204" y={136 + i * 56} width="380" height="42" rx="2"
              fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          ))}
        </>
      )}

      {id === "ai" && (
        <>
          {/* Feature importance chart */}
          <rect x="40" y="24" width="560" height="352" rx="3" fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          <line x1="160" y1="48" x2="160" y2="352" stroke="var(--svg-stroke)" strokeWidth="1" />
          {[
            { label: "Experience",  w: 0.82 },
            { label: "Education",   w: 0.68 },
            { label: "Skills",      w: 0.57 },
            { label: "Domain",      w: 0.44 },
            { label: "Location",    w: 0.31 },
            { label: "Tenure",      w: 0.22 },
          ].map((bar, i) => (
            <g key={i}>
              <text x="150" y={76 + i * 48} fontSize="10" textAnchor="end"
                fill="var(--svg-text)" fontFamily="monospace">{bar.label}</text>
              <rect x="164" y={60 + i * 48} width={bar.w * 400} height="24" rx="2"
                fill="var(--svg-accent-fill)" />
              <rect x="164" y={60 + i * 48} width={bar.w * 400 * 0.28} height="24" rx="2"
                fill="rgba(46,74,249,0.35)" />
              <text x={172 + bar.w * 400} y={76 + i * 48} fontSize="10"
                fill="var(--svg-text-dim)" fontFamily="monospace">
                {Math.round(bar.w * 100)}%
              </text>
            </g>
          ))}
          <text x="164" y="348" fontSize="9" fill="var(--svg-text-dim)" fontFamily="monospace">
            SHAP value (impact on model output) →
          </text>
        </>
      )}

      {id === "commerce" && (
        <>
          {/* Kanban pipeline */}
          <rect x="40" y="24" width="560" height="352" rx="3" fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          {["RECEIVED", "PROCESSING", "FULFILLMENT", "SHIPPED"].map((col, ci) => (
            <g key={col}>
              <rect x={48 + ci * 138} y="40" width="130" height="326" rx="2"
                fill={ci === 1 ? "var(--svg-accent-fill)" : "var(--svg-fill-base)"}
                stroke="var(--svg-stroke)" strokeWidth="1" />
              <text x={48 + ci * 138 + 10} y="58" fontSize="8" fill="var(--svg-text)"
                fontFamily="monospace" fontWeight="600">{col}</text>
              {Array.from({ length: 4 - ci }).map((_, ri) => (
                <rect key={ri} x={56 + ci * 138} y={68 + ri * 50} width="114" height="40" rx="2"
                  fill="var(--svg-fill-hover)" stroke="var(--svg-stroke)" strokeWidth="1" />
              ))}
            </g>
          ))}
          <rect x="40" y="320" width="560" height="1" fill="var(--svg-stroke)" />
          <text x="510" y="350" fontSize="14" fill="var(--svg-accent-text)"
            fontFamily="monospace" fontWeight="700">$24,891.00</text>
        </>
      )}

      {id === "healthcare" && (
        <>
          <rect x="40" y="24" width="560" height="352" rx="3" fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          {/* Now serving */}
          <rect x="56" y="48" width="248" height="68" rx="3"
            fill="var(--svg-accent-fill)" stroke="var(--svg-accent-stroke)" strokeWidth="1" />
          <text x="72" y="76" fontSize="9" fill="var(--svg-text)" fontFamily="monospace" fontWeight="600">
            NOW SERVING
          </text>
          <text x="72" y="100" fontSize="22" fill="var(--svg-text)" fontFamily="monospace" fontWeight="700">
            A-047
          </text>
          {/* Queue */}
          {["A-048", "A-049", "A-050", "A-051", "A-052"].map((token, i) => (
            <g key={i}>
              <rect x="56" y={132 + i * 42} width="248" height="34" rx="2"
                fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
              <text x="72" y={154 + i * 42} fontSize="12" fill="var(--svg-text)"
                fontFamily="monospace" fontWeight="600">{token}</text>
              <rect x="192" y={142 + i * 42} width="72" height="14" rx="7"
                fill="var(--svg-fill-hover)" />
              <text x="200" y={153 + i * 42} fontSize="8" fill="var(--svg-text-dim)"
                fontFamily="monospace">WAITING</text>
            </g>
          ))}
          {/* Departments */}
          <rect x="320" y="48" width="264" height="318" rx="3"
            fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          <text x="336" y="68" fontSize="9" fill="var(--svg-text-dim)"
            fontFamily="monospace" fontWeight="600">DEPARTMENTS</text>
          {["General", "Cardiology", "Pediatrics", "ENT", "Radiology"].map((dept, i) => (
            <rect key={i} x="332" y={80 + i * 52} width="240" height="40" rx="2"
              fill={i === 0 ? "var(--svg-accent-fill)" : "var(--svg-fill-base)"}
              stroke={i === 0 ? "var(--svg-accent-stroke)" : "var(--svg-stroke)"}
              strokeWidth="1" />
          ))}
          {["General", "Cardiology", "Pediatrics", "ENT", "Radiology"].map((dept, i) => (
            <text key={i} x="348" y={105 + i * 52} fontSize="10" fill="var(--svg-text)"
              fontFamily="monospace">{dept}</text>
          ))}
        </>
      )}

      {id === "automation" && (
        <>
          <rect x="40" y="24" width="560" height="352" rx="3" fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          {/* Pipeline nodes */}
          {[
            { x: 80,  y: 200, label: "TRIGGER",   accent: true  },
            { x: 220, y: 130, label: "VALIDATE",   accent: false },
            { x: 220, y: 270, label: "TRANSFORM",  accent: false },
            { x: 360, y: 200, label: "PROCESS",    accent: false },
            { x: 490, y: 140, label: "NOTIFY",     accent: false },
            { x: 490, y: 260, label: "STORE",      accent: false },
          ].map((node, i) => (
            <g key={i}>
              <rect x={node.x - 50} y={node.y - 20} width="100" height="40" rx="3"
                fill={node.accent ? "var(--svg-accent-fill)" : "var(--svg-fill-hover)"}
                stroke={node.accent ? "var(--svg-accent-stroke)" : "var(--svg-stroke)"}
                strokeWidth="1" />
              <text x={node.x} y={node.y + 4} fontSize="9" textAnchor="middle"
                fill={node.accent ? "var(--svg-accent-text)" : "var(--svg-text)"}
                fontFamily="monospace" fontWeight="600">{node.label}</text>
            </g>
          ))}
          {/* Connection lines */}
          {[
            [80,200,170,130],[80,200,170,270],
            [270,130,310,200],[270,270,310,200],
            [410,200,440,140],[410,200,440,260],
          ].map(([x1,y1,x2,y2],i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="var(--svg-stroke)" strokeWidth="1" strokeDasharray="4 5" />
          ))}
        </>
      )}

      {id === "enterprise" && (
        <>
          <rect x="40" y="24" width="560" height="352" rx="3" fill="var(--svg-fill-base)" stroke="var(--svg-stroke)" strokeWidth="1" />
          {/* Architecture diagram */}
          {[
            { x: 56,  y: 52,  w: 240, h: 100, label: "FRONTEND",       sub: "React · Next.js", accent: false },
            { x: 312, y: 52,  w: 272, h: 100, label: "API LAYER",       sub: "REST · GraphQL", accent: true  },
            { x: 56,  y: 172, w: 124, h: 80,  label: "AUTH",            sub: "JWT · OAuth",    accent: false },
            { x: 196, y: 172, w: 168, h: 80,  label: "SERVICES",        sub: "Queue · Cache",  accent: false },
            { x: 380, y: 172, w: 204, h: 80,  label: "DATABASE",        sub: "PostgreSQL",     accent: false },
            { x: 56,  y: 272, w: 528, h: 48,  label: "INFRASTRUCTURE — Docker · Nginx · Cloud", sub: "", accent: false },
          ].map((comp, i) => (
            <g key={i}>
              <rect x={comp.x} y={comp.y} width={comp.w} height={comp.h} rx="3"
                fill={comp.accent ? "var(--svg-accent-fill)" : "var(--svg-fill-base)"}
                stroke={comp.accent ? "var(--svg-accent-stroke)" : "var(--svg-stroke)"}
                strokeWidth="1" />
              <text x={comp.x + 14} y={comp.y + 22} fontSize="9" fontFamily="monospace"
                fontWeight="600" fill={comp.accent ? "var(--svg-accent-text)" : "var(--svg-text)"}>{comp.label}</text>
              {comp.sub && (
                <text x={comp.x + 14} y={comp.y + 40} fontSize="9" fontFamily="monospace"
                  fill="var(--svg-text-dim)">{comp.sub}</text>
              )}
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function WhatWeBuild() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useScrollReveal<HTMLElement>();
  const active = CATEGORIES[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="section-padding bg-grid-fine-light"
      style={{ backgroundColor: "var(--theme-alt-bg)" }}
      aria-labelledby="wtb-headline"
    >
      <div className="container-site">

        {/* Section headline */}
        <div style={{ marginBottom: "4rem" }}>
          <h2
            id="wtb-headline"
            data-reveal
            className="text-display-xl"
            style={{ color: "var(--theme-alt-text)" }}
          >
            WE BUILD SYSTEMS
            <br />
            THAT MOVE BUSINESSES.
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ── Category switcher ── */}
          <div
            data-reveal
            className="lg:col-span-5"
            style={{ transitionDelay: "80ms" }}
          >
            <div style={{ borderTop: "1px solid var(--theme-alt-border)" }}>
              {CATEGORIES.map((cat, i) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveIdx(i)}
                  aria-pressed={i === activeIdx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    textAlign: "left",
                    padding: "1.125rem 0",
                    background: "none",
                    border: "none",
                    borderBottom: "1px solid var(--theme-alt-border)",
                    cursor: "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.0625rem, 1.5vw, 1.375rem)",
                      fontWeight: 700,
                      letterSpacing: "-0.025em",
                      color: i === activeIdx ? "var(--theme-alt-text)" : "var(--theme-alt-btn-inactive)",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {cat.label}
                  </span>
                  <span
                    style={{
                      fontSize: "0.9375rem",
                      color: i === activeIdx ? "var(--dcp-blue)" : "transparent",
                      transition: "color 0.3s ease",
                    }}
                  >
                    →
                  </span>
                </button>
              ))}
            </div>

            {/* Description */}
            <p
              key={active.id}
              className="text-body"
              style={{
                color: "var(--theme-alt-text-dim)",
                marginTop: "2rem",
                animation: "fadeInUp 0.45s var(--ease-out-expo) forwards",
              }}
            >
              {active.description}
            </p>
          </div>

          {/* ── Environment visual ── */}
          <div
            data-reveal
            className="lg:col-span-7"
            style={{ transitionDelay: "160ms" }}
          >
            <div
              key={active.id}
              style={{
                position: "relative",
                aspectRatio: "16 / 10",
                backgroundColor: "var(--svg-fill-base)",
                border: "1px solid var(--theme-alt-border)",
                borderRadius: "2px",
                overflow: "hidden",
                animation: "fadeIn 0.5s ease forwards",
              }}
            >
              <div style={{ position: "absolute", inset: "1.5rem" }}>
                <EnvironmentVisual id={active.id} />
              </div>

              {/* Label bar */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem 1.125rem",
                  borderTop: "1px solid var(--theme-alt-border)",
                }}
              >
                <span
                  className="text-label"
                  style={{ fontSize: "0.5625rem", color: "var(--theme-alt-text-muted)" }}
                >
                  {String(activeIdx + 1).padStart(2, "0")} / {String(CATEGORIES.length).padStart(2, "0")}
                </span>
                <span
                  className="text-label"
                  style={{ fontSize: "0.5625rem", color: "var(--dcp-blue)" }}
                >
                  {active.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { featuredProjects } from "@/data/projects";
import type { Project } from "@/data/projects";

/* ─── Corner precision marks ─────────────────────────────────────────────── */
function CornerMarks() {
  return (
    <>
      {[
        { top: "0.75rem", left: "0.75rem",  bt: "1px", bb: "0",   bl: "1px", br: "0"   },
        { top: "0.75rem", right: "0.75rem", bt: "1px", bb: "0",   bl: "0",   br: "1px" },
        { bottom: "0.75rem", left: "0.75rem",  bt: "0",   bb: "1px", bl: "1px", br: "0"   },
        { bottom: "0.75rem", right: "0.75rem", bt: "0",   bb: "1px", bl: "0",   br: "1px" },
      ].map(({ bt, bb, bl, br, ...pos }, i) => (
        <div
          key={i}
          aria-hidden="true"
          style={{
            position: "absolute",
            width: "10px",
            height: "10px",
            borderTopWidth:    bt,
            borderBottomWidth: bb,
            borderLeftWidth:   bl,
            borderRightWidth:  br,
            borderStyle: "solid",
            borderColor: "rgba(255,255,255,0.28)",
            ...pos,
          }}
        />
      ))}
    </>
  );
}

/* ─── Individual project panel ───────────────────────────────────────────── */
function ProjectPanel({
  project,
  index,
  total,
  flip,
}: {
  project: Project;
  index: number;
  total: number;
  flip: boolean;
}) {
  const panelRef    = useRef<HTMLDivElement>(null);
  const tiltRef     = useRef<HTMLDivElement>(null);
  const mousePos    = useRef({ x: 0, y: 0 });
  const tiltCurrent = useRef({ rx: 0, ry: 0 });
  const rafRef      = useRef<number>(0);
  const tiltReady   = useRef(false); // only tilt after scroll-in completes

  /* ── Mouse tilt handlers ── */
  const onMouseMove = useCallback((e: MouseEvent) => {
    const el = tiltRef.current;
    if (!el || !tiltReady.current) return;
    const r = el.getBoundingClientRect();
    mousePos.current.x = ((e.clientX - r.left)  / r.width  - 0.5) * 2;
    mousePos.current.y = ((e.clientY - r.top)   / r.height - 0.5) * 2;
  }, []);

  const onMouseLeave = useCallback(() => {
    mousePos.current = { x: 0, y: 0 };
  }, []);

  /* ── RAF tilt loop ── */
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;

    const tick = () => {
      const targetRy = mousePos.current.x *  8;
      const targetRx = mousePos.current.y * -5;
      tiltCurrent.current.rx += (targetRx - tiltCurrent.current.rx) * 0.07;
      tiltCurrent.current.ry += (targetRy - tiltCurrent.current.ry) * 0.07;
      if (tiltReady.current) {
        el.style.transform =
          `perspective(1100px) rotateX(${tiltCurrent.current.rx}deg) rotateY(${tiltCurrent.current.ry}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    /* Attach to parent so leave is caught even when cursor slides off fast */
    const parent = el.parentElement;
    el.addEventListener("mousemove", onMouseMove as EventListener);
    parent?.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      el.removeEventListener("mousemove", onMouseMove as EventListener);
      parent?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [onMouseMove, onMouseLeave]);

  /* ── GSAP scroll animation ── */
  useEffect(() => {
    async function init() {
      try {
        const { gsap, ScrollTrigger } = await import("@/lib/gsap");
        void ScrollTrigger;
        const panel = panelRef.current;
        if (!panel) return;

        const outer    = panel.querySelector<HTMLElement>("[data-3d-outer]");
        const counter  = panel.querySelector<HTMLElement>("[data-t='counter']");
        const titleEl  = panel.querySelector<HTMLElement>("[data-t='title']");
        const desc     = panel.querySelector<HTMLElement>("[data-t='desc']");
        const industry = panel.querySelector<HTMLElement>("[data-t='industry']");
        const techs    = panel.querySelector<HTMLElement>("[data-t='techs']");

        /* If panel is already in viewport on mount, skip animation */
        const rect = panel.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85) {
          [outer, counter, titleEl, desc, industry, techs].forEach((el) => {
            if (!el) return;
            el.style.opacity = "1";
            el.style.transform = "none";
          });
          tiltReady.current = true;
          return;
        }

        const xDir = flip ? 48 : -48;

        /* Initial 3D hidden states */
        gsap.set(outer, {
          transformPerspective: 1500,
          rotateX: 20,
          rotateY: flip ? -6 : 6,
          y: 80,
          opacity: 0,
          scale: 0.91,
        });
        gsap.set([counter, titleEl, desc, industry, techs], {
          opacity: 0,
          x: xDir,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
          onComplete: () => { tiltReady.current = true; },
          onReverseComplete: () => { tiltReady.current = false; },
        });

        tl.to(outer, {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power3.out",
        })
          .to(counter,  { opacity: 1, x: 0, duration: 0.55, ease: "power2.out" }, 0.08)
          .to(titleEl,  { opacity: 1, x: 0, duration: 0.95, ease: "power3.out" }, 0.18)
          .to(desc,     { opacity: 1, x: 0, duration: 0.72, ease: "power2.out" }, 0.33)
          .to(industry, { opacity: 1, x: 0, duration: 0.62, ease: "power2.out" }, 0.42)
          .to(techs,    { opacity: 1, x: 0, duration: 0.60, ease: "power2.out" }, 0.50);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      } catch {
        /* Fallback: make everything visible */
        panelRef.current
          ?.querySelectorAll<HTMLElement>("[data-t],[data-3d-outer]")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
        tiltReady.current = true;
      }
    }

    const cleanup = init();
    return () => { cleanup.then((fn) => fn?.()); };
  }, [flip]);

  return (
    <div
      ref={panelRef}
      className="work-panel"
      style={{
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid var(--theme-border)",
      }}
    >
      <div
        className="container-site w-full"
        style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}
      >
        {/* Alternating layout via direction trick */}
        <div
          className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center"
          style={{ direction: flip ? "rtl" : "ltr" }}
        >

          {/* ── Text column ─────────────────────────────────── */}
          <div
            className="lg:col-span-5 flex flex-col gap-6"
            style={{ direction: "ltr" }}
          >
            <div
              data-t="counter"
              className="text-label"
              style={{ fontSize: "0.5625rem", color: "var(--theme-text-muted)" }}
            >
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </div>

            <h3
              data-t="title"
              className="text-display-lg"
              style={{ color: "var(--theme-text)", lineHeight: 0.95 }}
            >
              {project.name.toUpperCase()}
            </h3>

            <p
              data-t="desc"
              className="text-body"
              style={{ color: "var(--theme-text-dim)", maxWidth: "28rem" }}
            >
              {project.description.split(".")[0]}.
            </p>

            <div data-t="industry">
              <p
                className="text-label"
                style={{
                  fontSize: "0.5625rem",
                  color: "var(--theme-accent)",
                  marginBottom: "0.875rem",
                  letterSpacing: "0.15em",
                }}
              >
                {project.industry.toUpperCase()}
              </p>
            </div>

            <div data-t="techs" className="flex flex-wrap gap-x-3 gap-y-1.5">
              {project.technologies.slice(0, 5).map((tech, ti) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.6875rem",
                    fontWeight: 500,
                    color: "var(--theme-text-dim)",
                    letterSpacing: "0.03em",
                    opacity: 0.7,
                  }}
                >
                  {tech}
                  {ti < Math.min(4, project.technologies.length - 1) && (
                    <span style={{ marginLeft: "0.5rem", opacity: 0.3 }}>·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* ── Image column ────────────────────────────────── */}
          <div className="lg:col-span-7" style={{ direction: "ltr" }}>
            {/* Outer wrapper — GSAP 3D scroll animation target */}
            <div
              data-3d-outer
              style={{ willChange: "transform, opacity" }}
            >
              {/* Inner wrapper — mouse tilt target */}
              <div
                ref={tiltRef}
                className="work-3d-depth"
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  willChange: "transform",
                }}
              >
                {/* Main image card */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "3px",
                    overflow: "hidden",
                    border: "1px solid var(--theme-card-border)",
                    boxShadow:
                      "0 40px 90px rgba(0,0,0,0.4), 0 10px 30px rgba(0,0,0,0.25)",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} — ${project.tagline}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority={index === 0}
                  />

                  {/* Dark gradient always present — ensures corner marks + tagline readable */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.55) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Accent line top */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "10%",
                      right: "10%",
                      height: "1.5px",
                      background: "var(--theme-accent)",
                      opacity: 0.6,
                    }}
                  />

                  {/* Tagline badge */}
                  <div style={{ position: "absolute", bottom: "1.125rem", right: "1.125rem" }}>
                    <span
                      className="text-label"
                      style={{
                        fontSize: "0.5rem",
                        color: "rgba(255,255,255,0.45)",
                        letterSpacing: "0.18em",
                      }}
                    >
                      {project.tagline.toUpperCase()}
                    </span>
                  </div>

                  {/* Project index badge */}
                  <div style={{ position: "absolute", bottom: "1.125rem", left: "1.125rem" }}>
                    <span
                      className="text-label"
                      style={{
                        fontSize: "0.5rem",
                        color: "rgba(255,255,255,0.25)",
                        letterSpacing: "0.12em",
                      }}
                    >
                      {project.category?.toUpperCase()}
                    </span>
                  </div>

                  <CornerMarks />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
export default function Work() {
  return (
    <section
      id="work"
      style={{ backgroundColor: "var(--theme-work-bg)" }}
      aria-labelledby="work-headline"
    >
      {/* Header */}
      <div
        className="container-site"
        style={{ paddingTop: "clamp(5rem, 10vw, 9rem)", paddingBottom: "3.5rem" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderBottom: "1px solid var(--theme-border)",
            paddingBottom: "2rem",
          }}
        >
          <h2
            id="work-headline"
            className="text-display-xl"
            style={{ color: "var(--theme-text)" }}
          >
            SELECTED
            <br />
            WORK.
          </h2>
          <span
            className="text-label hidden sm:block"
            style={{
              fontSize: "0.5625rem",
              color: "var(--theme-text-muted)",
              paddingBottom: "0.25rem",
            }}
          >
            {featuredProjects.length} PROJECTS
          </span>
        </div>
      </div>

      {/* Panels */}
      {featuredProjects.map((project, i) => (
        <ProjectPanel
          key={project.id}
          project={project}
          index={i}
          total={featuredProjects.length}
          flip={i % 2 !== 0}
        />
      ))}

      {/* Footer note */}
      <div
        className="container-site"
        style={{ paddingTop: "2.5rem", paddingBottom: "clamp(5rem, 10vw, 8rem)" }}
      >
        <div
          style={{
            borderTop: "1px solid var(--theme-border)",
            paddingTop: "2rem",
          }}
        >
          <span
            className="text-label"
            style={{ fontSize: "0.5625rem", color: "var(--theme-text-muted)" }}
          >
            ALL PROJECTS ARE PRODUCTION SYSTEMS. CLIENT CONFIDENTIALITY OBSERVED.
          </span>
        </div>
      </div>
    </section>
  );
}

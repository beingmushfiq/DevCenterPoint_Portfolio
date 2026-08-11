"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse   = useRef({ x: -100, y: -100 });
  const rafRef  = useRef<number>(0);

  useEffect(() => {
    // Only on pointer-fine (mouse) devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Bring them into view immediately
    dot.style.opacity  = "1";
    ring.style.opacity = "1";

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      dot.style.left = `${e.clientX}px`;
      dot.style.top  = `${e.clientY}px`;
    };

    // Hover states via class
    const onEnterLink    = () => ring?.classList.add("is-hovering");
    const onLeaveLink    = () => ring?.classList.remove("is-hovering");
    const onEnterProject = () => { ring?.classList.remove("is-hovering"); ring?.classList.add("is-project"); };
    const onLeaveProject = () => ring?.classList.remove("is-project");

    // Lazy ring with inertia
    let rX = -100, rY = -100;
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;
    const tick = () => {
      rX = lerp(rX, mouse.current.x, 0.11);
      rY = lerp(rY, mouse.current.y, 0.11);
      ring.style.left = `${rX}px`;
      ring.style.top  = `${rY}px`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove, { passive: true });

    // Interactive elements
    const bindAll = () => {
      document.querySelectorAll("a, button, [role='button']").forEach((el) => {
        el.addEventListener("mouseenter", onEnterLink);
        el.addEventListener("mouseleave", onLeaveLink);
      });
      document.querySelectorAll(".work-panel").forEach((el) => {
        el.addEventListener("mouseenter", onEnterProject);
        el.addEventListener("mouseleave", onLeaveProject);
      });
    };

    // Bind now + after short delay for hydrated elements
    bindAll();
    const t = setTimeout(bindAll, 600);

    return () => {
      clearTimeout(t);
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div
        id="cursor-dot"
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
      />
      <div
        id="cursor-ring"
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
      />
    </>
  );
}

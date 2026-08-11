"use client";

import { useEffect, useRef } from "react";

// ─── Architectural elements ───────────────────────────────────────────────────
const MODULES = [
  { x: 0.08, y: 0.18, w: 0.20, h: 0.08, label: "DESIGN SYSTEM", sub: "UI · UX · DS", accent: false },
  { x: 0.58, y: 0.12, w: 0.26, h: 0.08, label: "ENGINEERING",   sub: "API · BACKEND", accent: true  },
  { x: 0.32, y: 0.44, w: 0.22, h: 0.08, label: "DATA LAYER",    sub: "DB · PIPELINE", accent: false },
  { x: 0.06, y: 0.65, w: 0.20, h: 0.08, label: "AUTOMATION",    sub: "AI · WORKFLOW", accent: false },
  { x: 0.66, y: 0.62, w: 0.24, h: 0.08, label: "DEPLOYMENT",    sub: "CLOUD · INFRA",  accent: false },
];

const CONNECTIONS = [
  { from: 0, to: 2 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 2, to: 4 },
];

const UI_FRAGMENTS = [
  // Table rows (data grid)
  { type: "table", x: 0.06, y: 0.34, w: 0.20, h: 0.24 },
  // Mini nav bar
  { type: "nav", x: 0.60, y: 0.34, w: 0.30, h: 0.055 },
  // Chart sparkline
  { type: "chart", x: 0.43, y: 0.70, w: 0.20, h: 0.15 },
];

const COORDS = [
  { x: 0.04, y: 0.05, text: "24.8607 N / 67.0011 E" },
  { x: 0.76, y: 0.92, text: "SYS.V4.2 / DCP" },
  { x: 0.88, y: 0.20, text: "NODE_02" },
];

// ─── Component ───────────────────────────────────────────────────────────────
export default function SystemMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Initialise start time client-side (avoids calling Date.now() during render)
    if (startRef.current === 0) startRef.current = Date.now();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ── Resize with ResizeObserver ──────────────────────────────────────────
    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    setSize();

    const ro = new ResizeObserver(setSize);
    ro.observe(canvas);

    // ── Mouse tracking ──────────────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      targetMouseRef.current = {
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top)  / r.height,
      };
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // ── Draw loop ───────────────────────────────────────────────────────────
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      if (!w || !h) { rafRef.current = requestAnimationFrame(draw); return; }

      // Smooth mouse
      if (!prefersReduced) {
        mouseRef.current.x += (targetMouseRef.current.x - mouseRef.current.x) * 0.04;
        mouseRef.current.y += (targetMouseRef.current.y - mouseRef.current.y) * 0.04;
      }

      // Assembly progress: 0 → 1 over ~2.2s
      const elapsed = (Date.now() - startRef.current) / 1000;
      const progress = Math.min(1, elapsed / 2.2);
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const prog = ease(progress);

      const px = (mouseRef.current.x - 0.5);
      const py = (mouseRef.current.y - 0.5);

      ctx.clearRect(0, 0, w, h);

      // ── Resolve theme at draw time ───────────────────────────────────────────
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      const lineBase      = isDark ? "rgba(255,255,255,0.032)" : "rgba(0,15,38,0.04)";
      const boxStroke     = isDark ? `rgba(255,255,255,0.13 * mProg)` : `rgba(0,15,38,0.12)`; // overridden per module
      const textColor     = isDark ? "rgba(255,255,255,0.55)"  : "rgba(0,15,38,0.55)";
      const textSub       = isDark ? "rgba(166,172,184,0.4)"   : "rgba(0,15,38,0.3)";
      const coordColor    = isDark ? "rgba(166,172,184,0.9)"   : "rgba(0,15,38,0.5)";
      const tableRow1     = isDark ? "rgba(255,255,255,0.025)" : "rgba(0,15,38,0.02)";
      const tableRow2     = isDark ? "rgba(255,255,255,0.01)"  : "rgba(0,15,38,0.01)";
      const tableText     = isDark ? "rgba(255,255,255,0.1)"   : "rgba(0,15,38,0.1)";
      const navFill       = isDark ? "rgba(255,255,255,0.04)"  : "rgba(0,15,38,0.03)";
      const navItem       = isDark ? "rgba(255,255,255,0.2)"   : "rgba(0,15,38,0.2)";
      const tableStroke   = isDark ? "rgba(255,255,255,0.08)"  : "rgba(0,15,38,0.07)";
      const navStroke     = isDark ? "rgba(255,255,255,0.09)"  : "rgba(0,15,38,0.07)";
      void boxStroke;

      // ── Subtle architectural reference lines ──────────────────────────────
      ctx.save();
      ctx.strokeStyle = lineBase;
      ctx.lineWidth = 0.5;
      [0.25, 0.5, 0.75].forEach((xr) => {
        ctx.beginPath();
        ctx.moveTo(w * xr + px * 8, 0);
        ctx.lineTo(w * xr + px * 8, h);
        ctx.stroke();
      });
      [0.33, 0.66].forEach((yr) => {
        ctx.beginPath();
        ctx.moveTo(0, h * yr + py * 8);
        ctx.lineTo(w, h * yr + py * 8);
        ctx.stroke();
      });
      ctx.restore();

      // ── Connection dashes ─────────────────────────────────────────────────
      CONNECTIONS.forEach(({ from, to }, i) => {
        const alpha = Math.max(0, Math.min(1, (prog - i * 0.12) * 4));
        if (alpha <= 0) return;

        const mA = MODULES[from];
        const mB = MODULES[to];
        const depth = 0.55;

        const ax = (mA.x + mA.w / 2) * w + px * 18 * depth;
        const ay = (mA.y + mA.h / 2) * h + py * 12 * depth;
        const bx = (mB.x + mB.w / 2) * w + px * 18 * depth;
        const by = (mB.y + mB.h / 2) * h + py * 12 * depth;

        // Animated partial draw
        const endX = ax + (bx - ax) * Math.min(1, (prog - i * 0.12) * 5);
        const endY = ay + (by - ay) * Math.min(1, (prog - i * 0.12) * 5);

        ctx.save();
        ctx.globalAlpha = alpha * 0.55;
        ctx.strokeStyle = "rgba(46,74,249,0.7)";
        ctx.lineWidth = 0.75;
        ctx.setLineDash([3, 7]);
        ctx.lineDashOffset = -elapsed * 8;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      });

      // ── Module boxes ──────────────────────────────────────────────────────
      MODULES.forEach((mod, i) => {
        const mProg = Math.max(0, Math.min(1, (prog - i * 0.10) * 5));
        if (mProg <= 0) return;

        const depth = i % 2 === 0 ? 1.0 : 0.55;
        const bx = mod.x * w + px * 20 * depth;
        const by = mod.y * h + py * 13 * depth;
        const bw = mod.w * w;
        const bh = mod.h * h;

        ctx.save();
        ctx.globalAlpha = mProg;

        // Box stroke — drawing from left edge
        ctx.strokeStyle = mod.accent
          ? `rgba(46,74,249,${0.65 * mProg})`
          : isDark ? `rgba(255,255,255,${0.13 * mProg})` : `rgba(0,15,38,${0.12 * mProg})`;
        ctx.lineWidth = mod.accent ? 1 : 0.75;

        // Animate the box drawing: width grows from 0
        const drawnW = bw * Math.min(1, mProg * 2);
        ctx.strokeRect(bx, by, drawnW, bh);

        // Text fades in after box is mostly drawn
        if (mProg > 0.5) {
          const textA = (mProg - 0.5) / 0.5;
          ctx.globalAlpha = textA;

          const fontSize = Math.max(8, Math.round(h * 0.013));
          const subSize  = Math.max(7, Math.round(h * 0.010));

          ctx.fillStyle = mod.accent ? "rgba(46,74,249,0.95)" : textColor;
          ctx.font = `600 ${fontSize}px Inter, system-ui`;
          ctx.fillText(mod.label, bx + bw * 0.06, by + bh * 0.48);

          ctx.fillStyle = textSub;
          ctx.font = `400 ${subSize}px Inter, system-ui`;
          ctx.fillText(mod.sub, bx + bw * 0.06, by + bh * 0.82);
        }

        // Corner crosshair marks
        if (mProg > 0.75) {
          const cA = (mProg - 0.75) / 0.25;
          ctx.globalAlpha = cA * 0.4;
          ctx.strokeStyle = mod.accent ? "rgba(46,74,249,0.6)" : (isDark ? "rgba(255,255,255,0.35)" : "rgba(0,15,38,0.25)");
          ctx.lineWidth = 0.5;
          const ms = 4;
          [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].forEach(
            ([cx, cy]) => {
              ctx.beginPath();
              ctx.moveTo(cx - ms, cy); ctx.lineTo(cx + ms, cy);
              ctx.moveTo(cx, cy - ms); ctx.lineTo(cx, cy + ms);
              ctx.stroke();
            }
          );
        }

        ctx.restore();
      });

      // ── UI Fragments ──────────────────────────────────────────────────────
      UI_FRAGMENTS.forEach((frag, i) => {
        const fProg = Math.max(0, Math.min(1, (prog - 0.4 - i * 0.08) * 4));
        if (fProg <= 0) return;

        const depth = 0.8;
        const fx = frag.x * w + px * 16 * depth;
        const fy = frag.y * h + py * 11 * depth;
        const fw = frag.w * w;
        const fh = frag.h * h;

        ctx.save();
        ctx.globalAlpha = fProg * 0.4;

        if (frag.type === "table") {
          const rows = 5;
          const rh   = fh / rows;
          ctx.strokeStyle = tableStroke;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(fx, fy, fw, fh);
          for (let r = 0; r < rows; r++) {
            ctx.fillStyle = r % 2 === 0 ? tableRow1 : tableRow2;
            ctx.fillRect(fx, fy + rh * r, fw, rh - 0.5);
            // Row stripes
            ctx.fillStyle = tableText;
            ctx.fillRect(fx + fw * 0.04, fy + rh * r + rh * 0.3, fw * 0.38, rh * 0.25);
            ctx.fillRect(fx + fw * 0.52, fy + rh * r + rh * 0.3, fw * 0.22, rh * 0.25);
          }
        } else if (frag.type === "nav") {
          ctx.fillStyle = navFill;
          ctx.fillRect(fx, fy, fw, fh);
          ctx.strokeStyle = navStroke;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(fx, fy, fw, fh);
          [0.06, 0.24, 0.40, 0.55].forEach((dx) => {
            ctx.fillStyle = navItem;
            ctx.fillRect(fx + fw * dx, fy + fh * 0.3, fw * 0.10, fh * 0.4);
          });
          // Accent pill
          ctx.fillStyle = "rgba(46,74,249,0.45)";
          ctx.fillRect(fx + fw * 0.78, fy + fh * 0.2, fw * 0.14, fh * 0.6);
        } else if (frag.type === "chart") {
          ctx.strokeStyle = "rgba(46,74,249,0.6)";
          ctx.lineWidth = 1.2;
          const pts = [0, 0.45, 0.2, 0.75, 0.5, 0.35, 0.75, 0.6, 1.0, 0.15];
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 2) {
            const cx = fx + pts[j] * fw;
            const cy = fy + fh - pts[j + 1] * fh;
            if (j === 0) { ctx.moveTo(cx, cy); } else { ctx.lineTo(cx, cy); }
          }
          ctx.stroke();
          // Fill area under the line
          ctx.beginPath();
          for (let j = 0; j < pts.length; j += 2) {
            const cx = fx + pts[j] * fw;
            const cy = fy + fh - pts[j + 1] * fh;
            if (j === 0) { ctx.moveTo(cx, cy); } else { ctx.lineTo(cx, cy); }
          }
          ctx.lineTo(fx + fw, fy + fh);
          ctx.lineTo(fx, fy + fh);
          ctx.closePath();
          ctx.fillStyle = "rgba(46,74,249,0.06)";
          ctx.fill();
        }

        ctx.restore();
      });

      // ── Coordinate labels ─────────────────────────────────────────────────
      COORDS.forEach((coord, i) => {
        const cProg = Math.max(0, Math.min(1, (prog - 0.55 - i * 0.08) * 5));
        if (cProg <= 0) return;

        const depth = 0.3;
        const cx = coord.x * w + px * 10 * depth;
        const cy = coord.y * h + py * 7  * depth;

        ctx.save();
        ctx.globalAlpha = cProg * 0.28;
        ctx.fillStyle = coordColor;
        ctx.font = `400 ${Math.max(7, Math.round(h * 0.009))}px 'Courier New', monospace`;
        ctx.fillText(coord.text, cx, cy);
        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-hidden="true"
      style={{ display: "block" }}
    />
  );
}

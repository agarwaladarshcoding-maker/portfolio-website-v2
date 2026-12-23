import { useReducedMotion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

type Packet = { x: number; y: number; v: number; bad: boolean; r: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number };

// Hero background: tool calls stream in, the gate lets good ones through and stops attacks.
export default function GateField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const attack = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [blocked, setBlocked] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let w = 0, h = 0, frame = 0, last = 0, flash = 0, visible = true;
    let packets: Packet[] = [];
    let sparks: Spark[] = [];
    const still = paused || !!reduced;
    const gate = () => w * (w < 768 ? 0.86 : 0.61);
    const spawn = (x: number, bad = Math.random() < 0.16): Packet => ({
      x, y: Math.random() * h, v: 50 + Math.random() * 90, bad, r: 1.4 + Math.random() * 1.6,
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const g = gate();
      const beam = ctx.createLinearGradient(0, 0, 0, h);
      const glow = 0.45 + flash * 0.5;
      beam.addColorStop(0, "rgba(104,178,160,0)");
      beam.addColorStop(0.5, `rgba(104,178,160,${glow})`);
      beam.addColorStop(1, "rgba(104,178,160,0)");
      ctx.fillStyle = beam;
      ctx.fillRect(g - 1, 0, 2 + flash * 2, h);
      for (const p of packets) {
        const c = p.bad ? "236,124,131" : p.x > g ? "104,178,160" : "152,166,179";
        const trail = ctx.createLinearGradient(p.x - 46, 0, p.x, 0);
        trail.addColorStop(0, `rgba(${c},0)`);
        trail.addColorStop(1, `rgba(${c},0.4)`);
        ctx.fillStyle = trail;
        ctx.fillRect(p.x - 46, p.y - 0.5, 46, 1);
        ctx.fillStyle = `rgba(${c},0.75)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fill();
      }
      for (const s of sparks) {
        ctx.fillStyle = `rgba(236,124,131,${s.life})`;
        ctx.fillRect(s.x, s.y, 2, 2);
      }
    };

    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const g = gate();
      let hits = 0;
      packets = packets.map((p) => {
        const x = p.x + p.v * dt;
        if (p.bad && x >= g) {
          hits++;
          for (let i = 0; i < 9; i++)
            sparks.push({ x: g, y: p.y, vx: -30 - Math.random() * 120, vy: (Math.random() - 0.5) * 160, life: 1 });
          return p.v > 200 ? null : spawn(-20);
        }
        return x > w + 50 ? spawn(-20) : { ...p, x };
      }).filter(Boolean) as Packet[];
      sparks = sparks
        .map((s) => ({ ...s, x: s.x + s.vx * dt, y: s.y + s.vy * dt, life: s.life - dt * 1.6 }))
        .filter((s) => s.life > 0);
      flash = hits ? 1 : Math.max(0, flash - dt * 2);
      if (hits) setBlocked((b) => b + hits);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (still || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const box = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      packets = Array.from({ length: Math.min(60, Math.round(w / 20)) }, () => {
        const x = Math.random() * w;
        return spawn(x, x < gate() && Math.random() < 0.16);
      });
      draw();
    };

    // A burst of fast attacks; every one of them stops at the gate.
    attack.current = () => {
      for (let i = 0; i < 14; i++)
        packets.push({ x: -20 - Math.random() * 160, y: Math.random() * h, v: 420 + Math.random() * 260, bad: true, r: 2.4 });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(el);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [paused, reduced]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="gate-field" />
      <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted pb-5 motion-reduce:hidden">
        <button type="button" disabled={paused} onClick={() => attack.current()} className="chip">Send an attack</button>
        <button type="button" onClick={() => setPaused((p) => !p)} className="chip">{paused ? "Play" : "Pause"}</button>
        <span>Attacks stopped at the gate: <span className="text-rose tabular-nums">{blocked}</span></span>
      </div>
    </>
  );
}

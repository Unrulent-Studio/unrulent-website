"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const CANS = [
  { name: "Purple", value: "#a100ff" },
  { name: "Gold", value: "#ffd600" },
  { name: "Pink", value: "#ff2e88" },
  { name: "Ice", value: "#22e1ff" },
  { name: "Chalk", value: "#f4f1ea" },
] as const;

/**
 * A section you can spray paint on. Mouse/pen: click and drag anywhere that
 * isn't a link or button. Touch: only after switching on "tag mode", so the
 * page still scrolls normally on phones.
 */
export function SprayWall({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState<string>(CANS[0].value);
  const [touchMode, setTouchMode] = useState(false);
  const [tagged, setTagged] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = section.getBoundingClientRect();
      // Keep what's already painted when the section resizes.
      const prev = document.createElement("canvas");
      prev.width = canvas.width;
      prev.height = canvas.height;
      if (canvas.width && canvas.height)
        prev.getContext("2d")?.drawImage(canvas, 0, 0);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (prev.width && prev.height) ctx.drawImage(prev, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  const puff = useCallback(
    (x: number, y: number) => {
      const ctx = canvasRef.current?.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = color;
      const radius = 18;
      for (let i = 0; i < 34; i++) {
        const a = Math.random() * Math.PI * 2;
        const r =
          radius * Math.sqrt(Math.random()) * (Math.random() < 0.15 ? 1.5 : 1);
        const s = Math.random() * 1.8 + 0.4;
        ctx.globalAlpha = 0.35 + Math.random() * 0.5;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, s, 0, Math.PI * 2);
        ctx.fill();
      }
      // Dense core.
      ctx.globalAlpha = 0.18;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.55, 0, Math.PI * 2);
      ctx.fill();
      // The occasional drip.
      if (Math.random() < 0.02) {
        const len = 18 + Math.random() * 60;
        const w = 1.5 + Math.random() * 2;
        ctx.globalAlpha = 0.9;
        ctx.fillRect(x - w / 2, y, w, len);
        ctx.beginPath();
        ctx.arc(x, y + len, w * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    [color],
  );

  const pos = (e: React.PointerEvent) => {
    const rect = sectionRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a, button, input, label")) return;
    if (e.pointerType === "touch" && !touchMode) return;
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const p = pos(e);
    last.current = p;
    puff(p.x, p.y);
    setTagged(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!drawing.current) return;
    const p = pos(e);
    const from = last.current ?? p;
    const dist = Math.hypot(p.x - from.x, p.y - from.y);
    const steps = Math.max(1, Math.floor(dist / 4));
    for (let i = 1; i <= steps; i++) {
      puff(
        from.x + ((p.x - from.x) * i) / steps,
        from.y + ((p.y - from.y) * i) / steps,
      );
    }
    last.current = p;
  };

  const stop = () => {
    drawing.current = false;
    last.current = null;
  };

  const buff = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    setTagged(false);
  };

  return (
    <section
      ref={sectionRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      className={`relative cursor-crosshair select-none ${touchMode ? "touch-none" : ""} ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 mix-blend-screen"
      />
      <div className="relative z-10">{children}</div>

      <div className="absolute right-3 bottom-14 z-20 flex items-center gap-2 rounded-full border-2 border-chalk/20 bg-ink/80 px-3 py-2 backdrop-blur sm:right-6 sm:bottom-16">
        <span className="tag hidden text-sm text-chalk/70 md:inline">
          {tagged ? "Nice piece." : "Click & drag to tag this wall"}
        </span>
        <button
          type="button"
          onClick={() => setTouchMode((v) => !v)}
          aria-pressed={touchMode}
          className={`poster rounded-full px-3 py-1 text-sm md:hidden ${touchMode ? "bg-gold text-ink" : "bg-chalk/10 text-chalk"}`}
        >
          {touchMode ? "Tagging" : "Tag it"}
        </button>
        <div
          className="flex gap-1.5"
          role="radiogroup"
          aria-label="Spray colour"
        >
          {CANS.map((can) => (
            <button
              key={can.value}
              type="button"
              role="radio"
              aria-checked={color === can.value}
              aria-label={can.name}
              onClick={() => setColor(can.value)}
              className={`h-6 w-6 rounded-full border-2 transition-transform ${color === can.value ? "scale-125 border-chalk" : "border-ink"}`}
              style={{ background: can.value }}
            />
          ))}
        </div>
        {tagged && (
          <button
            type="button"
            onClick={buff}
            className="poster rounded-full bg-chalk/10 px-3 py-1 text-sm text-chalk hover:bg-chalk hover:text-ink"
          >
            Buff
          </button>
        )}
      </div>
    </section>
  );
}

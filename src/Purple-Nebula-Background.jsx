import React, { useEffect, useRef } from "react";

/**
 * Purple Nebula Galaxy Background
 * - Full-screen animated "live" nebula in purple hues
 * - Soft drifting starfield on an HTML canvas
 * - Drop your page content inside the overlay container
 *
 * Usage: export default component and render in your app root.
 */
export default function PurpleNebulaBackground() {
  const canvasRef = useRef(null);
  const animationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * DPR;
    canvas.height = height * DPR;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(DPR, DPR);

    const STAR_COUNT = Math.floor((width * height) / 4500);

    // Create stars
    const stars = new Array(STAR_COUNT).fill(0).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random() * Math.PI * 2,
      s: Math.random() * 0.25 + 0.05, // speed
      tw: Math.random() * 0.8 + 0.2,   // twinkle speed factor
    }));

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#0b0212");
    gradient.addColorStop(1, "#14051f");

    let t = 0;
    const draw = () => {
      t += 0.0025;
      // Background base
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Nebula noise-like clouds using layered radial gradients
      // draw several blurred circles with purple/magenta tones
      const clouds = 8;
      for (let i = 0; i < clouds; i++) {
        const nx = (Math.sin(t * (0.8 + i * 0.1)) + 1) * 0.5; // 0..1
        const ny = (Math.cos(t * (0.7 + i * 0.13)) + 1) * 0.5; // 0..1
        const cx = nx * width;
        const cy = ny * height;
        const radius = Math.max(width, height) * (0.25 + (i % 3) * 0.12);

        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        // Purple palette
        g.addColorStop(0, `rgba(180, 80, 255, ${0.10 + (i % 3) * 0.03})`);
        g.addColorStop(0.4, `rgba(120, 40, 220, ${0.06 + (i % 3) * 0.025})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // Stars
      for (const s of stars) {
        s.x += s.s; // drift to the right
        s.y -= s.s * 0.15; // slight upward drift
        if (s.x > width + 2) s.x = -2;
        if (s.y < -2) s.y = height + 2;

        // Twinkle
        const twinkle = 0.6 + 0.4 * Math.sin((t * 10 + s.a) * s.tw);
        ctx.globalAlpha = twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "#E6D0FF"; // soft lavender stars
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * DPR;
      canvas.height = height * DPR;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.scale(DPR, DPR);
    };

    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Animated Nebula + Starfield Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />

      {/* Extra soft glow overlays (pure CSS, animated) */}
      <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70">
        <div className="absolute -inset-1 animate-[float1_14s_ease-in-out_infinite] blur-3xl"
             style={{
               background:
                 "radial-gradient(40% 35% at 20% 30%, rgba(232, 170, 255, 0.25), transparent 70%)," +
                 "radial-gradient(45% 40% at 80% 30%, rgba(160, 90, 255, 0.22), transparent 70%)," +
                 "radial-gradient(60% 55% at 50% 70%, rgba(120, 50, 220, 0.18), transparent 80%)",
             }}
        />
        <div className="absolute -inset-1 animate-[float2_18s_ease-in-out_infinite] blur-3xl"
             style={{
               background:
                 "radial-gradient(35% 30% at 30% 60%, rgba(255, 180, 255, 0.18), transparent 75%)," +
                 "radial-gradient(50% 45% at 70% 70%, rgba(190, 130, 255, 0.16), transparent 80%)",
             }}
        />
      </div>

      {/* Page content overlay */}
      <div className="relative z-10 grid h-full place-items-center p-8 text-center text-white">
        <div className="max-w-xl rounded-2xl bg-white/5 p-6 shadow-2xl ring-1 ring-white/10 backdrop-blur">
          <h1 className="mb-2 text-3xl font-semibold">Your Purple Galaxy ✨</h1>
          <p className="mb-4 text-base opacity-90">
            Drop your page content here. The animated background runs behind everything.
          </p>
          <div className="mx-auto flex w-full max-w-md items-center gap-2">
            <input
              className="flex-1 rounded-xl bg-white/10 px-4 py-2 outline-none ring-1 ring-white/20 placeholder-white/60"
              placeholder="Type something…"
            />
            <button className="rounded-xl px-4 py-2 ring-1 ring-white/25 bg-white/10 hover:bg-white/20 transition">
              Go
            </button>
          </div>
        </div>
      </div>

      {/* Keyframes (Tailwind arbitrary values used above) */}
      <style>{`
        @keyframes float1 { 0%,100% { transform: translate3d(-2%, -1%, 0) scale(1.02); } 50% { transform: translate3d(2%, 1%, 0) scale(1.06); } }
        @keyframes float2 { 0%,100% { transform: translate3d(1%, 2%, 0) scale(1.02); } 50% { transform: translate3d(-1%, -2%, 0) scale(1.05); } }
      `}</style>
    </div>
  );
}

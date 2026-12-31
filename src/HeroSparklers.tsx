import { useEffect, useRef } from 'react';

type Spark = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  width: number;
  hot: boolean;
  secondary?: boolean;
};

type Anchor = { x: number; y: number; burstAt: number; interval: number; rate: number };

// Subtle, refined gold-to-copper palette tuned for crisp visibility on Toyon's Champagne Ivory theme.
const SPARK_BRIGHT = '#f5b800';
const SPARK_GOLD = '#d98200';
const SPARK_COPPER = '#9e4700';
const SPARK_CORE = '#ffe88a';

// Light, tasteful golden sparklers floating along the viewport edges across the whole website.
export default function HeroSparklers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let raf = 0;
    let last = 0;
    let stopped = false;
    const sparks: Spark[] = [];

    const anchors = (): Anchor[] => {
      const mobile = width < 700;
      const base: [number, number, number][] = mobile
        ? [
            [0.12, 0.18, 0.8],
            [0.88, 0.22, 0.8],
          ]
        : [
            [0.09, 0.20, 0.85],
            [0.91, 0.22, 0.85],
            [0.07, 0.62, 0.72],
            [0.93, 0.64, 0.72],
          ];
      return base.map(([x, y, rate], i) => ({
        x,
        y,
        rate,
        interval: 1.9 + (i % 2) * 0.75,
        burstAt: i * 0.75,
      }));
    };

    let emitters: Anchor[] = [];

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 700 ? 1.25 : 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      emitters = anchors();
    };

    const spawnBurst = (emitter: Anchor, count: number) => {
      const ox = emitter.x * width;
      const oy = emitter.y * height;
      const small = width < 700;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = (small ? 62 : 90) + Math.random() * (small ? 72 : 112);
        const maxLife = 0.48 + Math.random() * 0.34;
        sparks.push({
          x: ox,
          y: oy,
          px: ox,
          py: oy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (small ? 18 : 24),
          life: maxLife,
          maxLife,
          width: 1.1 + Math.random() * 1.0,
          hot: Math.random() < 0.48,
        });
      }
    };

    const spawnCrackle = (x: number, y: number) => {
      for (let i = 0; i < 2; i++) {
        const a = Math.random() * Math.PI * 2;
        const speed = 22 + Math.random() * 34;
        const maxLife = 0.16 + Math.random() * 0.12;
        sparks.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: maxLife,
          maxLife,
          width: 0.9,
          hot: true,
          secondary: true,
        });
      }
    };

    const maxSparks = () => (width < 700 ? 22 : 42);
    const active = () => !stopped && !document.hidden && !reduced.matches;

    let elapsed = 0;

    const frame = (now: number) => {
      raf = 0;
      if (stopped) return;
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
      if (!width || !height || !active()) return;

      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      elapsed += dt;

      for (const emitter of emitters) {
        if (elapsed >= emitter.burstAt) {
          if (sparks.length < maxSparks()) {
            const count = Math.round((width < 700 ? 7 : 10) * emitter.rate);
            spawnBurst(emitter, count);
          }
          emitter.burstAt = elapsed + emitter.interval + Math.random() * 1.1;
        }
      }

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      // Delicate cross-flash right as each sparkler blooms.
      for (const emitter of emitters) {
        const since = emitter.interval - (emitter.burstAt - elapsed);
        if (since >= 0 && since < 0.2) {
          const glow = 1 - since / 0.2;
          const ex = emitter.x * width;
          const ey = emitter.y * height;
          const arm = (width < 700 ? 8 : 11) * glow;

          ctx.globalAlpha = glow * 0.72;
          ctx.strokeStyle = SPARK_GOLD;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(ex - arm, ey); ctx.lineTo(ex + arm, ey);
          ctx.moveTo(ex, ey - arm); ctx.lineTo(ex, ey + arm);
          ctx.stroke();

          ctx.globalAlpha = glow * 0.9;
          ctx.fillStyle = SPARK_CORE;
          ctx.beginPath();
          ctx.arc(ex, ey, 2 + glow * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vy += (s.secondary ? 110 : 175) * dt;
        const drag = Math.pow(s.secondary ? 0.16 : 0.26, dt);
        s.vx *= drag;
        s.vy *= drag;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        if (s.life <= 0) {
          if (!s.secondary && s.hot && Math.random() < 0.12 && sparks.length < maxSparks()) {
            spawnCrackle(s.x, s.y);
          }
          sparks.splice(i, 1);
          continue;
        }
        const t = s.life / s.maxLife;
        const trail = s.secondary ? 0.022 : 0.044;

        ctx.globalAlpha = Math.min(0.92, t * 1.05);
        ctx.strokeStyle = t > 0.65 ? SPARK_BRIGHT : t > 0.3 ? SPARK_GOLD : SPARK_COPPER;
        ctx.lineWidth = s.width * (0.55 + t * 0.85);
        ctx.beginPath();
        ctx.moveTo(s.px - s.vx * trail, s.py - s.vy * trail);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        if (s.hot && t > 0.28) {
          ctx.globalAlpha = t * 0.95;
          ctx.fillStyle = SPARK_CORE;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.width * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!raf && active()) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    // Open gently with just one subtle burst on each top flank.
    if (emitters.length >= 1) spawnBurst(emitters[0], width < 700 ? 6 : 9);
    if (emitters.length >= 2) spawnBurst(emitters[1], width < 700 ? 6 : 9);
    wake();

    const onResize = () => { resize(); wake(); };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', wake);
    reduced.addEventListener('change', wake);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', wake);
      reduced.removeEventListener('change', wake);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-sparklers" aria-hidden="true" />;
}

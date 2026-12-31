import { useEffect, useRef } from 'react';

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
  crystal: boolean;
  angle: number;
  spin: number;
  color: string;
};

// Cool pearl/ice hues read clearly on Champagne Ivory AND look crisp white over the red sidebar and navy footer.
const FLAKE_COLORS = ['#bfd8ec', '#d5e6f5', '#e7f1fa', '#ffffff'];

// Gentle, multi-depth falling snow rain drifting smoothly across the entire website.
export default function SnowRain() {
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
    let flakes: Flake[] = [];

    const makeFlake = (anywhere: boolean): Flake => {
      const mobile = width < 700;
      const depth = Math.random(); // 0 = far, 1 = near
      const crystal = depth > 0.78;
      const r = crystal
        ? (mobile ? 3.2 : 4.2) + Math.random() * 2.4
        : (mobile ? 1.1 : 1.4) + depth * (mobile ? 2.2 : 2.8);
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -12 - Math.random() * 24,
        r,
        speed: (mobile ? 22 : 26) + depth * (mobile ? 36 : 48),
        drift: 10 + depth * 18,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.42 + depth * 0.48,
        crystal,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.7,
        color: FLAKE_COLORS[Math.floor(Math.random() * (crystal ? 3 : FLAKE_COLORS.length))],
      };
    };

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 700 ? 1.25 : 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      const target = width < 700 ? 34 : 62;
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () => makeFlake(true));
      } else if (flakes.length < target) {
        while (flakes.length < target) flakes.push(makeFlake(true));
      } else if (flakes.length > target) {
        flakes.length = target;
      }
    };

    const drawCrystal = (f: Flake) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.strokeStyle = f.color;
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -f.r);
        ctx.moveTo(0, -f.r * 0.55);
        ctx.lineTo(-f.r * 0.28, -f.r * 0.8);
        ctx.moveTo(0, -f.r * 0.55);
        ctx.lineTo(f.r * 0.28, -f.r * 0.8);
        ctx.stroke();
      }
      ctx.restore();
    };

    const active = () => !stopped && !document.hidden && !reduced.matches;

    const frame = (now: number) => {
      raf = 0;
      if (stopped) return;
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
      if (!width || !height || !active()) return;

      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const t = now / 1000;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speed * dt;
        f.x += Math.sin(t * 0.85 + f.phase) * f.drift * dt;
        f.angle += f.spin * dt;

        if (f.y > height + 16 || f.x < -20 || f.x > width + 20) {
          flakes[i] = makeFlake(false);
          continue;
        }

        ctx.globalAlpha = f.opacity;
        if (f.crystal) {
          drawCrystal(f);
        } else {
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          // Tiny frosty rim keeps soft flakes readable against light ivory backgrounds.
          ctx.strokeStyle = '#9ec1de44';
          ctx.lineWidth = 0.6;
          ctx.stroke();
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

  return <canvas ref={canvasRef} className="snow-rain" aria-hidden="true" />;
}

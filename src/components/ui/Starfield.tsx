import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number };

const LINK = 110;
const LINK2 = LINK * LINK;
const MOUSE = 170;
const MOUSE2 = MOUSE * MOUSE;
const REPEL2 = 110 * 110;

/** Nền "chòm sao": các hạt sáng trôi chậm, nối với nhau và phản ứng theo chuột. */
export default function Starfield({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Canvas không cần độ phân giải quá cao: giới hạn DPR để giảm số pixel phải vẽ
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let inView = true;

    // Vẽ sẵn một "đốm sáng" một lần, sau đó chỉ drawImage (rẻ hơn rất nhiều so với shadowBlur)
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext('2d')!;
    const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(224, 242, 254, 1)');
    g.addColorStop(0.25, 'rgba(125, 211, 252, 0.6)');
    g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 32, 32);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const n = particles.length;

      if (!reduceMotion) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x += width;
          else if (p.x > width) p.x -= width;
          if (p.y < 0) p.y += height;
          else if (p.y > height) p.y -= height;

          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REPEL2 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = (1 - d / 110) * 0.6;
            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
      }

      // Đường nối giữa các hạt
      ctx.lineWidth = 0.6;
      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          if (dx > LINK || dx < -LINK) continue;
          const dy = a.y - b.y;
          if (dy > LINK || dy < -LINK) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            ctx.strokeStyle = `rgba(96,165,250,${(1 - d2 / LINK2) * 0.15})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Đường nối tới con trỏ
      if (mouse.x > -9000) {
        ctx.lineWidth = 0.8;
        for (const a of particles) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE2) {
            ctx.strokeStyle = `rgba(34,211,238,${(1 - d2 / MOUSE2) * 0.45})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Các hạt sáng
      for (const p of particles) {
        const s = p.r * 6;
        ctx.globalAlpha = p.a;
        ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((width * height) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.3 + 0.4,
        a: Math.random() * 0.6 + 0.35,
      }));
      if (reduceMotion) draw();
    };

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    // Chỉ chạy khi canvas nằm trong màn hình và tab đang mở
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    observer.observe(canvas);
    const handleVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };

    resize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouse, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      observer.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

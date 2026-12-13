import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/** Cuộn mượt có quán tính cho chuột/touchpad. Cảm ứng điện thoại giữ cuộn gốc. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      anchors: { offset: -90 },
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Logo / nút "lên đầu trang" dùng href="#"
    const handleTop = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href="#"]');
      if (!a) return;
      e.preventDefault();
      lenis.scrollTo(0);
    };
    document.addEventListener('click', handleTop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', handleTop);
      lenis.destroy();
    };
  }, []);

  return null;
}

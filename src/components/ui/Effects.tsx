import { useEffect, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'motion/react';

/** Nền cố định toàn trang: cực quang, lưới, hạt nhiễu. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0c1a3a_0%,#03050c_60%)]" />
      {/* Dùng radial-gradient thay cho filter blur: chỉ animate transform nên GPU xử lý nhẹ, cuộn mượt */}
      <div className="animate-aurora absolute -left-[10%] -top-[20%] h-[60vw] w-[60vw] bg-[radial-gradient(closest-side,rgba(6,182,212,0.10),transparent)] will-change-transform" />
      <div className="animate-aurora-slow absolute -right-[15%] top-[20%] h-[55vw] w-[55vw] bg-[radial-gradient(closest-side,rgba(79,70,229,0.13),transparent)] will-change-transform" />
      <div className="animate-aurora absolute bottom-[-25%] left-[20%] h-[50vw] w-[50vw] bg-[radial-gradient(closest-side,rgba(29,78,216,0.12),transparent)] will-change-transform" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-noise absolute inset-0" />
    </div>
  );
}

/** Thanh tiến độ cuộn trang ở mép trên. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
    />
  );
}

/** Quầng sáng mờ đi theo con trỏ (chỉ trên máy có chuột). */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const x = useSpring(mx, { stiffness: 90, damping: 20, mass: 0.6 });
  const y = useSpring(my, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 -ml-[300px] -mt-[300px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.07),transparent_60%)]"
    />
  );
}

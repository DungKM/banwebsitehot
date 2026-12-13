import type { MouseEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

/** Hiệu ứng "nam châm": phần tử bị kéo nhẹ về phía con trỏ. */
export default function Magnetic({ children, className = '', strength = 0.3 }: Props) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(my, { stiffness: 200, damping: 15, mass: 0.3 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left - rect.width / 2) * strength);
    my.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div onMouseMove={handleMove} onMouseLeave={reset} style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

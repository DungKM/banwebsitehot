import { useId } from 'react';
import { motion } from 'motion/react';
import { useLang } from '../../i18n/LanguageContext';

const HEX = 'M24 3 L42 13.5 V34.5 L24 45 L6 34.5 V13.5 Z';
// Chữ "B" vẽ bằng nét: thân dọc + 2 vòng cung, vòng dưới rộng hơn cho cân thị giác
const B_STEM = 'M17.5 14 V34';
const B_BOWLS = 'M17.5 14 H25 a5 5 0 0 1 0 10 H17.5 M17.5 24 H26.5 a5 5 0 0 1 0 10 H17.5';

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (delay: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.2, delay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.2, delay } },
  }),
};

/** Biểu tượng Bernard Dev: lục giác phát sáng + monogram "B". */
export function LogoMark({ size = 40, animate = true }: { size?: number; animate?: boolean }) {
  const id = useId().replace(/:/g, '');
  const stroke = `url(#bd-stroke-${id})`;
  const letter = `url(#bd-letter-${id})`;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="overflow-visible">
      <defs>
        <linearGradient id={`bd-stroke-${id}`} x1="6" y1="3" x2="42" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22d3ee" />
          <stop offset="0.5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id={`bd-letter-${id}`} x1="17" y1="14" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#7dd3fc" />
        </linearGradient>
        <linearGradient id={`bd-fill-${id}`} x1="24" y1="3" x2="24" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f1b3d" />
          <stop offset="1" stopColor="#070b18" />
        </linearGradient>
        <filter id={`bd-glow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Lục giác: xoay 60° khi hover (vẫn giữ nguyên hình) */}
      <g className="origin-center transition-transform duration-700 ease-out [transform-box:fill-box] group-hover:rotate-60">
        <path d={HEX} fill={`url(#bd-fill-${id})`} />
        <motion.path
          d={HEX}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
          filter={`url(#bd-glow-${id})`}
          variants={draw}
          initial={animate ? 'hidden' : false}
          animate="show"
          custom={0}
        />
      </g>

      {/* Monogram B */}
      <motion.path
        d={B_STEM}
        stroke={letter}
        strokeWidth="3.2"
        strokeLinecap="round"
        variants={draw}
        initial={animate ? 'hidden' : false}
        animate="show"
        custom={0.5}
      />
      <motion.path
        d={B_BOWLS}
        stroke={letter}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
        initial={animate ? 'hidden' : false}
        animate="show"
        custom={0.7}
      />

      {/* Điểm sáng ở đỉnh lục giác */}
      <motion.circle
        cx="42"
        cy="13.5"
        r="2.2"
        fill="#67e8f9"
        filter={`url(#bd-glow-${id})`}
        initial={animate ? { scale: 0 } : false}
        animate={{ scale: [1, 1.35, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />
    </svg>
  );
}

/** Logo đầy đủ: biểu tượng + chữ "Bernard Dev". */
export default function Logo({ animate = true }: { animate?: boolean }) {
  const { lang } = useLang();
  return (
    <a href="#" className="group flex items-center gap-2.5" aria-label={lang === 'vi' ? 'Bernard Dev - về đầu trang' : 'Bernard Dev - back to top'}>
      <span className="relative drop-shadow-[0_0_14px_rgba(56,189,248,0.45)] transition-[filter] duration-500 group-hover:drop-shadow-[0_0_20px_rgba(56,189,248,0.8)]">
        <LogoMark size={40} animate={animate} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-white">
          Bernard<span className="text-shine ml-1.5">Dev</span>
        </span>
        <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.32em] text-slate-500 transition-colors group-hover:text-cyan-300/80">
          Web Developer
        </span>
      </span>
    </a>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, Gauge, ShieldCheck, Smartphone } from 'lucide-react';
import Starfield from './ui/Starfield';
import CodeWindow from './ui/CodeWindow';
import Magnetic from './ui/Magnetic';
import Tilt from './ui/Tilt';
import { useLang } from '../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;

const content = {
  vi: {
    badge: 'Sẵn sàng nhận dự án mới',
    lead: 'Biến ý tưởng thành',
    words: ['Website chuyên nghiệp', 'Cửa hàng online', 'Landing page', 'Hệ thống quản trị'],
    desc: 'Thiết kế & lập trình website trọn gói theo yêu cầu — từ website doanh nghiệp, cửa hàng online đến hệ thống quản trị. Hỗ trợ deploy, bàn giao đầy đủ source code và tài liệu.',
    primary: 'Liên hệ ngay',
    secondary: 'Xem kỹ năng',
    checks: ['Bàn giao Source Code', 'Hỗ trợ Deploy', 'Tài liệu & Báo cáo'],
    badges: ['Tối ưu tốc độ', 'Chuẩn responsive', 'Bảo mật'],
    scroll: 'Cuộn xuống',
  },
  en: {
    badge: 'Available for new projects',
    lead: 'Turning ideas into',
    words: ['Professional websites', 'Online stores', 'Landing pages', 'Admin systems'],
    desc: 'End-to-end web design & development tailored to you — from business websites and online stores to admin systems. Deployment support, full source code and documentation included.',
    primary: 'Get in touch',
    secondary: 'View skills',
    checks: ['Full source code', 'Deployment support', 'Docs & reports'],
    badges: ['Speed optimized', 'Fully responsive', 'Secure'],
    scroll: 'Scroll down',
  },
};

const badgeStyles = [
  { icon: Gauge, className: '-left-6 top-10', delay: 0 },
  { icon: Smartphone, className: '-right-4 top-1/2', delay: 1.2 },
  { icon: ShieldCheck, className: 'left-8 -bottom-6', delay: 2.4 },
];

export default function Hero() {
  const { lang } = useLang();
  const t = content[lang];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % 4), 2800);
    return () => window.clearInterval(id);
  }, []);

  const word = t.words[index % t.words.length];

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      <Starfield className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(6,182,212,0.14),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8"
      >
        <div className="@container text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-1.5 text-sm font-medium text-cyan-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-6 text-[clamp(1.75rem,9cqw,4.5rem)] font-extrabold leading-[1.15] tracking-tight text-white"
          >
            {t.lead}
            <span className="relative mt-2 block h-[1.25em] overflow-hidden text-[min(1em,7cqw)]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={word}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.55, ease }}
                  className="text-shine absolute inset-x-0 whitespace-nowrap lg:text-left"
                >
                  {word}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease }}
            className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-slate-400 md:text-xl lg:mx-0"
          >
            {t.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#contact"
                className="btn-shine group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_40px_-10px_rgba(56,189,248,0.8)] transition-shadow hover:shadow-[0_0_60px_-8px_rgba(56,189,248,0.9)] sm:w-auto"
              >
                {t.primary}
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#skills"
                className="flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-8 py-4 text-lg font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06] sm:w-auto"
              >
                {t.secondary}
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-slate-400 lg:justify-start"
          >
            {t.checks.map((item, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-2"
              >
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-6 bg-[radial-gradient(closest-side,rgba(56,189,248,0.22),rgba(79,70,229,0.12)_55%,transparent)]" />
          <Tilt max={6}>
            <CodeWindow />
          </Tilt>

          {badgeStyles.map(({ icon: Icon, className, delay }, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
              className={`absolute hidden items-center gap-2 rounded-xl border border-white/10 bg-ink-800/90 px-3.5 py-2.5 text-xs font-semibold text-slate-200 shadow-xl sm:flex ${className}`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                <Icon size={15} />
              </span>
              {t.badges[i]}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-label={t.scroll}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-2">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-cyan-300"
          />
        </span>
      </motion.a>
    </section>
  );
}

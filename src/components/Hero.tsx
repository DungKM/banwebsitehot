import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2, Gauge, ShieldCheck, Smartphone } from 'lucide-react';
import StorePreview from './ui/StorePreview';
import { HeroDecor } from '../season/SeasonDecor';
import { useSeason } from '../season/SeasonContext';
import { useLang } from '../i18n/LanguageContext';
import { tone } from './ui/tones';

const ease = [0.22, 1, 0.36, 1] as const;

const content = {
  vi: {
    badge: 'Sẵn sàng nhận dự án mới',
    greeting: { default: '', noel: 'Giáng sinh an lành', tet: 'Chúc mừng năm mới' },
    lead: 'Biến ý tưởng thành',
    words: ['Website chuyên nghiệp', 'Cửa hàng online', 'Landing page', 'Hệ thống quản trị'],
    desc: 'Thiết kế & lập trình website trọn gói theo yêu cầu — từ website doanh nghiệp, cửa hàng online đến hệ thống quản trị. Hỗ trợ deploy, bàn giao đầy đủ source code và tài liệu.',
    primary: 'Liên hệ ngay',
    secondary: 'Xem kỹ năng',
    checks: ['Bàn giao Source Code', 'Hỗ trợ Deploy', 'Tài liệu & Báo cáo'],
    badges: ['Tối ưu tốc độ', 'Chuẩn responsive', 'Bảo mật'],
  },
  en: {
    badge: 'Available for new projects',
    greeting: { default: '', noel: 'Merry Christmas', tet: 'Happy New Year' },
    lead: 'Turning ideas into',
    words: ['Professional websites', 'Online stores', 'Landing pages', 'Admin systems'],
    desc: 'End-to-end web design & development tailored to you — from business websites and online stores to admin systems. Deployment support, full source code and documentation included.',
    primary: 'Get in touch',
    secondary: 'View skills',
    checks: ['Full source code', 'Deployment support', 'Docs & reports'],
    badges: ['Speed optimized', 'Fully responsive', 'Secure'],
  },
};

const badgeIcons = [Gauge, Smartphone, ShieldCheck];

export default function Hero() {
  const { lang } = useLang();
  const t = content[lang];
  const season = useSeason();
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
    <section ref={ref} className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-brand-50 via-white to-accent-50 pb-20 pt-32 lg:pb-24 lg:pt-40">
      <HeroDecor />
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8"
      >
        <div className="@container text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-8 flex flex-wrap items-center justify-center gap-2.5 text-sm font-medium lg:justify-start"
          >
            {t.greeting[season] && (
              <span className="rounded-full border border-brand-600 bg-brand-600 px-4 py-1.5 text-white">{t.greeting[season]}</span>
            )}
            <span className="inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-brand-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mb-6 text-[clamp(1.75rem,9cqw,4.5rem)] font-extrabold leading-[1.15] tracking-tight text-slate-900"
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
                  className="text-brand-600 absolute inset-x-0 whitespace-nowrap lg:text-left"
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
            className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl lg:mx-0"
          >
            {t.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <div className="w-full sm:w-auto">
              <a
                href="#contact"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 px-8 py-4 text-lg font-semibold text-white transition-colors sm:w-auto"
              >
                {t.primary}
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="w-full sm:w-auto">
              <a
                href="#skills"
                className="flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-4 text-lg font-medium text-slate-800 transition-colors hover:border-brand-200 hover:bg-slate-50 sm:w-auto"
              >
                {t.secondary}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } } }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-slate-600 lg:justify-start"
          >
            {t.checks.map((item, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className="flex items-center gap-2"
              >
                <CheckCircle2 size={18} className="text-emerald-600" />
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
          <StorePreview />
          <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            {badgeIcons.map((Icon, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className={`grid h-7 w-7 place-items-center rounded-lg ${tone(i + 1).soft}`}>
                  <Icon size={16} />
                </span>
                {t.badges[i]}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

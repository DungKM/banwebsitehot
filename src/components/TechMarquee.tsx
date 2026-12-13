import { useLang } from '../i18n/LanguageContext';

const techs = [
  'React',
  'Next.js',
  'Vue.js',
  'TypeScript',
  'Tailwind CSS',
  'Laravel',
  'PHP',
  'Node.js',
  'MySQL',
  'WordPress',
  'WooCommerce',
  'Git',
  'Nginx',
  'VPS Linux',
  'Vercel',
  'Figma',
];

export default function TechMarquee() {
  const { lang } = useLang();
  return (
    <section
      aria-label={lang === 'vi' ? 'Công nghệ sử dụng' : 'Technologies I use'}
      className="relative overflow-hidden border-y border-white/5 bg-white/[0.015] py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...techs, ...techs].map((tech, i) => (
          <span
            key={i}
            aria-hidden={i >= techs.length}
            className="flex items-center gap-3 pr-12 font-mono text-sm uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-cyan-300"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}

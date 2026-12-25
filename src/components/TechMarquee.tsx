import { useLang } from '../i18n/LanguageContext';
import { tone } from './ui/tones';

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
      className="relative overflow-hidden border-y border-slate-200 bg-white py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...techs, ...techs].map((tech, i) => (
          <span
            key={i}
            aria-hidden={i >= techs.length}
            className="flex items-center gap-3 pr-12 text-sm font-medium text-slate-500 transition-colors hover:text-brand-600"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${tone(i % techs.length).dot}`} />
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}

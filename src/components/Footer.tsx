import { ArrowUp } from 'lucide-react';
import { LinkedInIcon } from './ui/BrandIcons';
import { contact } from '../data/contact';
import Logo from './ui/Logo';
import { useLang } from '../i18n/LanguageContext';

const content = {
  vi: { tagline: 'Thiết kế và Lập trình Website chuyên nghiệp.', links: ['Dịch vụ', 'Kỹ năng', 'Dự án', 'Liên hệ'], top: 'Lên đầu trang' },
  en: { tagline: 'Professional Web Design & Development.', links: ['Services', 'Skills', 'Projects', 'Contact'], top: 'Back to top' },
};

export default function Footer() {
  const { lang } = useLang();
  const t = content[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-ink-950 py-12 text-slate-500">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Logo animate={false} />

          <p className="text-center text-sm md:text-left">
            &copy; {currentYear} Bernard Dev. {t.tagline}
          </p>

          <div className="flex items-center gap-6 text-sm">
            <a href="#services" className="transition-colors hover:text-cyan-300">{t.links[0]}</a>
            <a href="#skills" className="transition-colors hover:text-cyan-300">{t.links[1]}</a>
            <a href="#projects" className="transition-colors hover:text-cyan-300">{t.links[2]}</a>
            <a href="#contact" className="transition-colors hover:text-cyan-300">{t.links[3]}</a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:-translate-y-1 hover:border-[#0A66C2]/60 hover:text-[#4a9be8] hover:shadow-[0_0_18px_-4px_rgba(10,102,194,0.9)]"
            >
              <LinkedInIcon size={15} />
            </a>
            <a
              href="#"
              aria-label={t.top}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-all hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.8)]"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

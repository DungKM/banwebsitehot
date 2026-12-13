import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Logo from './ui/Logo';
import LanguageToggle from './ui/LanguageToggle';
import { useLang } from '../i18n/LanguageContext';

const content = {
  vi: {
    links: [
      { name: 'Về tôi', href: '#about' },
      { name: 'Dịch vụ', href: '#services' },
      { name: 'Kỹ năng', href: '#skills' },
      { name: 'Dự án', href: '#projects' },
      { name: 'Quy trình', href: '#workflow' },
      { name: 'Liên hệ', href: '#contact' },
    ],
    cta: 'Nhận tư vấn',
    ctaMobile: 'Nhận tư vấn miễn phí',
    open: 'Mở menu',
    close: 'Đóng menu',
  },
  en: {
    links: [
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Skills', href: '#skills' },
      { name: 'Projects', href: '#projects' },
      { name: 'Process', href: '#workflow' },
      { name: 'Contact', href: '#contact' },
    ],
    cta: 'Get a quote',
    ctaMobile: 'Get a free consultation',
    open: 'Open menu',
    close: 'Close menu',
  },
};

export default function Navbar() {
  const { lang } = useLang();
  const t = content[lang];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tự làm nổi mục menu tương ứng với phần đang xem
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    content.vi.links.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition-all duration-500 sm:px-4 ${
            isScrolled
              ? 'border-white/10 bg-ink-900/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-transparent'
          }`}
        >
          <Logo />

          <nav className="hidden items-center gap-0.5 lg:flex">
            {t.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                  active === link.href ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{link.name}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <a
              href="#contact"
              className="btn-shine hidden whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_-6px_rgba(56,189,248,0.8)] transition-shadow hover:shadow-[0_0_35px_-4px_rgba(56,189,248,0.9)] xl:inline-flex"
            >
              {t.cta}
            </a>
            <button
              className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/5 lg:hidden"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? t.close : t.open}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-ink-900/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            {t.links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  active === link.href ? 'bg-white/[0.06] text-white' : 'text-slate-300 hover:bg-white/5'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </motion.a>
            ))}
            <a
              href="#contact"
              className="mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-center text-base font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              {t.ctaMobile}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

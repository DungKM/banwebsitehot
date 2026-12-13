import { motion } from 'motion/react';
import { Languages } from 'lucide-react';
import { useLang, type Lang } from '../../i18n/LanguageContext';

const options: { value: Lang; label: string; aria: string }[] = [
  { value: 'vi', label: 'VI', aria: 'Tiếng Việt' },
  { value: 'en', label: 'EN', aria: 'English' },
];

/** Công tắc chuyển ngôn ngữ VI / EN với nền trượt. */
export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      role="radiogroup"
      aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Choose language'}
      className={`relative flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 ${className}`}
    >
      <Languages size={14} className="mx-1.5 hidden text-slate-500 sm:block" aria-hidden="true" />
      {options.map((opt) => {
        const active = lang === opt.value;
        return (
          <button
            key={opt.value}
            role="radio"
            aria-checked={active}
            aria-label={opt.aria}
            onClick={() => setLang(opt.value)}
            className={`relative rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
              active ? 'text-white' : 'text-slate-500 hover:text-slate-200'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 shadow-[0_0_14px_-3px_rgba(56,189,248,0.8)]"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

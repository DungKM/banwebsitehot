import { motion } from 'motion/react';
import { TelegramIcon, ZaloIcon } from './ui/BrandIcons';
import { contact } from '../data/contact';
import { useLang } from '../i18n/LanguageContext';

const labels = {
  vi: ['Nhắn qua Zalo', 'Nhắn qua Telegram'],
  en: ['Chat on Zalo', 'Message on Telegram'],
};

const buttons = [
  {
    href: contact.zaloUrl,
    Icon: ZaloIcon,
    bg: 'bg-[#0068FF]',
    ring: 'bg-[#0068FF]/60',
    glow: 'shadow-[0_8px_30px_-6px_rgba(0,104,255,0.9)]',
  },
  {
    href: contact.telegramUrl,
    Icon: TelegramIcon,
    bg: 'bg-[#229ED9]',
    ring: 'bg-[#229ED9]/60',
    glow: 'shadow-[0_8px_30px_-6px_rgba(34,158,217,0.9)]',
  },
];

/** 2 nút tròn nổi cố định góc phải, luôn đi theo khi cuộn trang. */
export default function FloatingContact() {
  const { lang } = useLang();
  return (
    <div data-build-group className="fixed bottom-5 right-4 z-40 flex flex-col gap-3.5 sm:bottom-7 sm:right-6">
      {buttons.map(({ href, Icon, bg, ring, glow }, i) => {
        const label = labels[lang][i];
        return (
        <motion.a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          initial={{ opacity: 0, x: 60, scale: 0.5 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1.2 + i * 0.15 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          className="group relative flex h-13 w-13 items-center justify-center sm:h-14 sm:w-14"
        >
          {/* Sóng lan tỏa */}
          <span
            className={`absolute inset-0 animate-ping rounded-full ${ring} [animation-duration:2.2s]`}
            style={{ animationDelay: `${i * 1.1}s` }}
          />
          <span className={`absolute -inset-1.5 rounded-full ${ring} opacity-30`} />

          {/* Nút chính, lắc nhẹ định kỳ để gây chú ý */}
          <motion.span
            animate={{ rotate: [0, -14, 12, -8, 6, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 4, delay: 2.5 + i * 0.5 }}
            className={`relative flex h-full w-full items-center justify-center rounded-full border-2 border-white/80 text-white ${bg} ${glow}`}
          >
            <Icon size={i === 0 ? 34 : 26} className={i === 0 ? '' : '-ml-0.5'} />
          </motion.span>

          {/* Nhãn hiện ra khi rê chuột */}
          <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-lg border border-white/10 bg-ink-900/95 px-3 py-1.5 text-sm font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            {label}
          </span>
        </motion.a>
        );
      })}
    </div>
  );
}

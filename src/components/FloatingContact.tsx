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
    icon: <ZaloIcon className="h-full w-full" />,
    shape: 'rounded-[37%]',
  },
  {
    href: contact.telegramUrl,
    icon: <TelegramIcon size={26} className="-ml-0.5" />,
    shape: 'rounded-full bg-[#229ED9]',
  },
];

/** 2 nút tròn nổi cố định góc phải, luôn đi theo khi cuộn trang. */
export default function FloatingContact() {
  const { lang } = useLang();
  return (
    <div data-build-group className="fixed bottom-5 right-4 z-40 flex flex-col gap-3.5 sm:bottom-7 sm:right-6">
      {buttons.map(({ href, icon, shape }, i) => {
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
          <span
            className={`relative flex h-full w-full items-center justify-center text-white shadow-md ${shape}`}
          >
            {icon}
          </span>

          {/* Nhãn hiện ra khi rê chuột */}
          <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white opacity-0 shadow-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            {label}
          </span>
        </motion.a>
        );
      })}
    </div>
  );
}

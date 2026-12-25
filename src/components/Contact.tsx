import { motion } from 'motion/react';
import { Mail, Phone, Send } from 'lucide-react';
import { LinkedInIcon, TelegramIcon, ZaloIcon } from './ui/BrandIcons';
import { contact } from '../data/contact';
import { useLang } from '../i18n/LanguageContext';

const content = {
  vi: {
    eyebrow: 'Liên hệ',
    title: ['Sẵn sàng bắt đầu ', 'dự án?'],
    desc: 'Hãy liên hệ với tôi để được tư vấn miễn phí và nhận báo giá chi tiết cho website của bạn. Tôi luôn sẵn sàng hỗ trợ!',
    zalo: 'Chat qua Zalo',
    telegram: 'Nhắn tin Telegram',
  },
  en: {
    eyebrow: 'Contact',
    title: ['Ready to start your ', 'project?'],
    desc: "Reach out for a free consultation and a detailed quote for your website. I'm always happy to help!",
    zalo: 'Chat on Zalo',
    telegram: 'Message on Telegram',
  },
};

const infoItems = [
  { href: `tel:${contact.phone}`, icon: Phone, text: contact.phoneDisplay, external: false },
  { href: `mailto:${contact.email}`, icon: Mail, text: contact.email, external: false },
  { href: contact.telegramUrl, icon: Send, text: `@${contact.telegram}`, external: true },
  { href: contact.linkedinUrl, icon: LinkedInIcon, text: 'LinkedIn', external: true },
];

export default function Contact() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="contact" className="relative py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm px-6 py-14 text-center md:px-14">
            <div className="relative z-10">
              <div className="mb-5 text-sm font-semibold text-brand-600">
                {t.eyebrow}
              </div>
              <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-5xl">
                {t.title[0]}
                <span className="text-brand-600">{t.title[1]}</span>
              </h2>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600">{t.desc}</p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <div className="w-full sm:w-auto">
                  <a
                    href={contact.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 px-8 py-4 text-lg font-bold text-white sm:w-auto"
                  >
                    <ZaloIcon className="h-9 w-9 ring-2 ring-white" />
                    {t.zalo}
                  </a>
                </div>
                <div className="w-full sm:w-auto">
                  <a
                    href={contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-colors hover:border-brand-200 hover:bg-slate-50 sm:w-auto"
                  >
                    <TelegramIcon size={22} className="text-[#229ED9]" />
                    {t.telegram}
                  </a>
                </div>
              </div>

              <div className="mx-auto mt-12 grid w-fit justify-items-center gap-x-12 gap-y-4 border-t border-slate-200 pt-8 text-slate-600 sm:grid-cols-2 sm:justify-items-start">
                {infoItems.map(({ href, icon: Icon, text, external }) => (
                  <a
                    key={href}
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-2 break-all transition-colors hover:text-brand-600"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-brand-600 transition-colors">
                      <Icon size={16} />
                    </span>
                    {text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

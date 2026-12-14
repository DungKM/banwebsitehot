import { motion } from 'motion/react';
import { Mail, Phone, Send } from 'lucide-react';
import Magnetic from './ui/Magnetic';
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
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glow-border relative rounded-3xl"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-6 py-14 text-center md:px-14">
            {/* Trang trí: vòng quỹ đạo + quầng sáng */}
            <div className="animate-spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/10" />
            <div className="animate-spin-slower pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/[0.07]" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 bg-[radial-gradient(closest-side,rgba(6,182,212,0.22),transparent)]" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-96 w-96 bg-[radial-gradient(closest-side,rgba(79,70,229,0.28),transparent)]" />

            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
                {t.eyebrow}
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400" />
              </div>
              <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
                {t.title[0]}
                <span className="text-shine">{t.title[1]}</span>
              </h2>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">{t.desc}</p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={contact.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_-10px_rgba(56,189,248,0.9)] sm:w-auto"
                  >
                    <ZaloIcon size={28} className="text-white" />
                    {t.zalo}
                  </a>
                </Magnetic>
                <Magnetic className="w-full sm:w-auto">
                  <a
                    href={contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-4 text-lg font-bold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08] sm:w-auto"
                  >
                    <TelegramIcon size={22} className="text-[#36b3ee]" />
                    {t.telegram}
                  </a>
                </Magnetic>
              </div>

              <div className="mx-auto mt-12 grid w-fit justify-items-center gap-x-12 gap-y-4 border-t border-white/10 pt-8 text-slate-400 sm:grid-cols-2 sm:justify-items-start">
                {infoItems.map(({ href, icon: Icon, text, external }) => (
                  <a
                    key={href}
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-2 break-all transition-colors hover:text-cyan-200"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-cyan-300 transition-shadow group-hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.8)]">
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

import { motion } from 'motion/react';
import { ArrowRight, Code2, Layers, ShieldCheck } from 'lucide-react';
import Tilt from './ui/Tilt';
import Magnetic from './ui/Magnetic';
import { LinkedInIcon, TelegramIcon } from './ui/BrandIcons';
import { contact } from '../data/contact';
import { useLang } from '../i18n/LanguageContext';

const highlightIcons = [Layers, Code2, ShieldCheck];

const content = {
  vi: {
    eyebrow: 'Về tôi',
    hello: 'Xin chào, tôi là',
    available: 'Sẵn sàng nhận dự án',
    p1: [
      'Tôi là ',
      'Full-stack Web Developer',
      ', chuyên thiết kế và lập trình website theo yêu cầu cho doanh nghiệp và cửa hàng. Tôi đã tham gia xây dựng những nền tảng thực tế như ',
      ' và hệ thống y tế số ',
      '.',
    ],
    p2: 'Với tôi, một website tốt không chỉ đẹp — nó phải nhanh, dễ quản trị và thực sự giúp bạn đạt được mục tiêu. Tôi luôn trao đổi rõ ràng, làm đúng hẹn và đồng hành cùng bạn cả sau khi bàn giao.',
    highlights: [
      { title: 'Full-stack trọn gói', desc: 'Từ giao diện, backend đến deploy — một người lo trọn.' },
      { title: 'Code sạch, bàn giao đủ', desc: 'Source code rõ ràng, có tài liệu, dễ nâng cấp về sau.' },
      { title: 'Đồng hành lâu dài', desc: 'Hỗ trợ, bảo trì và nâng cấp sau khi bàn giao.' },
    ],
    cta: 'Làm việc cùng tôi',
  },
  en: {
    eyebrow: 'About me',
    hello: "Hi, I'm",
    available: 'Open for projects',
    p1: [
      "I'm a ",
      'Full-stack Web Developer',
      ' building custom websites for businesses and shops. I have helped build real-world platforms such as ',
      ' and the digital health system ',
      '.',
    ],
    p2: "To me, a good website isn't just beautiful — it has to be fast, easy to manage and genuinely help you reach your goals. I communicate clearly, deliver on time and stay with you after launch.",
    highlights: [
      { title: 'End-to-end full-stack', desc: 'From UI and backend to deployment — one person handles it all.' },
      { title: 'Clean code, full handover', desc: 'Clear, documented source code that is easy to extend.' },
      { title: 'Long-term partner', desc: 'Support, maintenance and upgrades after handover.' },
    ],
    cta: 'Work with me',
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Ảnh chân dung */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
            className="relative mx-auto w-full max-w-[420px]"
          >
            {/* Vòng quỹ đạo + quầng sáng phía sau */}
            <div className="pointer-events-none absolute -inset-16 bg-[radial-gradient(closest-side,rgba(56,189,248,0.22),rgba(79,70,229,0.12)_55%,transparent)]" />
            <div className="animate-spin-slow pointer-events-none absolute -inset-8 rounded-full border border-dashed border-cyan-400/15" />
            <div className="animate-spin-slower pointer-events-none absolute -inset-16 rounded-full border border-indigo-400/10">
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_4px_rgba(103,232,249,0.7)]" />
            </div>

            <Tilt max={6}>
              <div className="glow-border relative rounded-full p-2">
                <div className="relative aspect-square overflow-hidden rounded-full bg-ink-800 shadow-[0_0_60px_-15px_rgba(56,189,248,0.6)] ring-1 ring-white/10">
                  {/* Ảnh gốc là hình tròn trên nền trắng: phóng nhẹ để giấu viền trắng */}
                  <img
                    src="/about/bernard.jpg"
                    alt="Hoang Anh Dung (Bernard) - Full-stack Web Developer"
                    className="h-full w-full scale-[1.04] object-cover"
                    loading="lazy"
                  />
                  {/* Hòa ảnh vào tông xanh đen: tối nhẹ ở viền, giữ sáng khuôn mặt */}
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,transparent_55%,rgba(7,11,24,0.45))]" />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-600/15 mix-blend-overlay" />
                </div>
              </div>
            </Tilt>

            <div className="relative mt-6 text-center">
              <p className="text-2xl font-bold text-white">
                Hoang Anh Dung <span className="text-shine">(Bernard)</span>
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/90">Full-stack Web Developer</p>
            </div>

            {/* Nhãn nổi */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-3 top-10 flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800/95 px-3.5 py-2.5 text-xs font-semibold text-slate-200 shadow-xl sm:-right-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t.available}
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-3 bottom-24 flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800/95 px-3.5 py-2.5 font-mono text-xs font-semibold text-cyan-200 shadow-xl sm:-left-8"
            >
              <Code2 size={15} />
              {'<code with care />'}
            </motion.div>
          </motion.div>

          {/* Nội dung giới thiệu */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80"
            >
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
              {t.eyebrow}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-6 text-3xl font-bold leading-tight text-white md:text-5xl"
            >
              {t.hello} Hoang Anh Dung <span className="text-shine">(Bernard)</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-10 space-y-4 text-lg leading-relaxed text-slate-400"
            >
              <p>
                {t.p1[0]}
                <span className="font-semibold text-slate-200">{t.p1[1]}</span>
                {t.p1[2]}
                <span className="text-cyan-300">Ommicom</span>, <span className="text-cyan-300">Printcart</span>
                {t.p1[3]}
                <span className="text-cyan-300">E-Records</span>
                {t.p1[4]}
              </p>
              <p>{t.p2}</p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              className="mb-10 grid gap-4 sm:grid-cols-3"
            >
              {t.highlights.map(({ title, desc }, i) => {
                const Icon = highlightIcons[i];
                return (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-cyan-400/30"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} />
                  </div>
                  <h3 className="mb-1 font-semibold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{desc}</p>
                </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="#contact"
                  className="btn-shine group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-7 py-3.5 font-semibold text-white shadow-[0_0_35px_-10px_rgba(56,189,248,0.8)] sm:w-auto"
                >
                  {t.cta}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06] sm:w-auto"
                >
                  <TelegramIcon size={18} className="text-[#36b3ee]" />@{contact.telegram}
                </a>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 font-semibold text-slate-200 transition-colors hover:border-[#0A66C2]/60 hover:bg-white/[0.06] sm:w-auto"
                >
                  <LinkedInIcon size={17} className="text-[#4a9be8]" />
                  LinkedIn
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

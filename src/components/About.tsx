import { motion } from 'motion/react';
import { ArrowRight, Code2, Layers, ShieldCheck } from 'lucide-react';
import { LinkedInIcon, TelegramIcon } from './ui/BrandIcons';
import { contact } from '../data/contact';
import { useLang } from '../i18n/LanguageContext';
import { tone } from './ui/tones';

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
    <section id="about" className="relative border-y border-slate-200 bg-slate-50 py-20 md:py-24">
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
            <div>
              <div className="relative rounded-full border border-slate-200 bg-white p-2">
                <div className="relative aspect-square overflow-hidden rounded-full bg-slate-100">
                  {/* Ảnh gốc là hình tròn trên nền trắng: phóng nhẹ để giấu viền trắng */}
                  <img
                    src="/about/bernard.jpg"
                    alt="Hoang Anh Dung (Bernard) - Full-stack Web Developer"
                    className="h-full w-full scale-[1.04] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="relative mt-6 text-center">
              <p className="text-2xl font-bold text-slate-900">
                Hoang Anh Dung <span className="text-brand-600">(Bernard)</span>
              </p>
              <p className="text-sm font-medium text-brand-600">Full-stack Web Developer</p>
            </div>

            {/* Nhãn nổi */}
            <div
              className="absolute -right-3 top-10 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-md sm:-right-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t.available}
            </div>
            <div
              className="absolute -left-3 bottom-24 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs font-semibold text-brand-600 shadow-md sm:-left-8"
            >
              <Code2 size={15} />
              {'<code with care />'}
            </div>
          </motion.div>

          {/* Nội dung giới thiệu */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="mb-5 text-sm font-semibold text-brand-600"
            >
              {t.eyebrow}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-6 text-3xl font-bold leading-tight text-slate-900 md:text-5xl"
            >
              {t.hello} Hoang Anh Dung <span className="text-brand-600">(Bernard)</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-10 space-y-4 text-lg leading-relaxed text-slate-600"
            >
              <p>
                {t.p1[0]}
                <span className="font-semibold text-slate-800">{t.p1[1]}</span>
                {t.p1[2]}
                <span className="text-brand-600">Ommicom</span>, <span className="text-brand-600">Printcart</span>
                {t.p1[3]}
                <span className="text-brand-600">E-Records</span>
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
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-300 hover:border-brand-200"
                >
                  <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${tone(i + 1).soft}`}>
                    <Icon size={18} />
                  </div>
                  <h3 className="mb-1 font-semibold text-slate-900">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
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
              <div className="w-full sm:w-auto">
                <a
                  href="#contact"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 px-7 py-3.5 font-semibold text-white sm:w-auto"
                >
                  {t.cta}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <div className="w-full sm:w-auto">
                <a
                  href={contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-800 transition-colors hover:border-brand-200 hover:bg-slate-50 sm:w-auto"
                >
                  <TelegramIcon size={18} className="text-[#229ED9]" />@{contact.telegram}
                </a>
              </div>
              <div className="w-full sm:w-auto">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-800 transition-colors hover:border-[#0A66C2]/60 hover:bg-slate-50 sm:w-auto"
                >
                  <LinkedInIcon size={17} className="text-[#0A66C2]" />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

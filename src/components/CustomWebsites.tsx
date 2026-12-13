import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Tilt from './ui/Tilt';
import { useLang } from '../i18n/LanguageContext';

const content = {
  vi: {
    imageAlt: 'Lập trình website theo yêu cầu',
    commit: 'Cam kết',
    commitValue: 'Theo đúng yêu cầu',
    eyebrow: 'May đo riêng',
    title: ['Website may đo riêng', 'cho từng nhu cầu'],
    desc: 'Dù bạn là một cửa hàng nhỏ cần trang bán hàng, một doanh nghiệp cần website giới thiệu công ty, hay một sinh viên đang cần hoàn thiện đồ án tốt nghiệp — tôi đều có thể hỗ trợ bạn xây dựng một website hoàn chỉnh từ A đến Z.',
    features: [
      'Tư vấn ý tưởng và luồng nghiệp vụ',
      'Thiết kế giao diện (UI/UX) độc quyền',
      'Lập trình tính năng theo yêu cầu đặc thù',
      'Tối ưu SEO và tốc độ tải trang',
      'Tích hợp thanh toán, API bên thứ ba',
      'Deploy lên Hosting/VPS/Cloud server',
    ],
    types: ['Website Doanh nghiệp', 'Website Bán hàng', 'Landing Page', 'Đồ án Sinh viên'],
  },
  en: {
    imageAlt: 'Custom website development',
    commit: 'Guaranteed',
    commitValue: 'Built to your spec',
    eyebrow: 'Tailor-made',
    title: ['Tailor-made websites', 'for every need'],
    desc: "Whether you're a small shop needing an online store, a company needing a corporate website, or a student finishing a graduation project — I can help you build a complete website from A to Z.",
    features: [
      'Idea & business-flow consulting',
      'Unique UI/UX design',
      'Custom features for specific needs',
      'SEO & page-speed optimization',
      'Payment & third-party API integration',
      'Deploy to Hosting / VPS / Cloud',
    ],
    types: ['Business websites', 'Online stores', 'Landing pages', 'Student projects'],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function CustomWebsites() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="w-full lg:w-1/2"
          >
            <Tilt max={5} className="relative">
              {/* Vòng quỹ đạo trang trí */}
              <div className="animate-spin-slow pointer-events-none absolute -inset-10 rounded-full border border-dashed border-cyan-400/10" />
              <div className="absolute -inset-4 bg-[radial-gradient(closest-side,rgba(56,189,248,0.25),rgba(79,70,229,0.15)_55%,transparent)]" />

              <div className="glow-border relative rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80"
                    alt={t.imageAlt}
                    className="aspect-[4/3] w-full object-cover saturate-[0.8]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/80 via-blue-950/40 to-cyan-500/10 mix-blend-multiply" />
                  <div className="animate-scan pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(103,232,249,0.15)_50%,transparent_60%)]" />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-white/10 bg-ink-800/90 p-5 shadow-2xl sm:block md:-right-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-sm font-bold text-emerald-300 shadow-[0_0_20px_-4px_rgba(52,211,153,0.7)]">
                    100%
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-400">{t.commit}</p>
                    <p className="font-bold text-white">{t.commitValue}</p>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
              {t.eyebrow}
            </div>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-5xl">
              {t.title[0]} <br />
              <span className="text-shine">{t.title[1]}</span>
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-400">{t.desc}</p>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="mb-10 grid gap-4 sm:grid-cols-2"
            >
              {t.features.map((feature, i) => (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 p-1 text-cyan-300">
                    <Check size={13} strokeWidth={3} />
                  </div>
                  <span className="font-medium text-slate-300">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-wrap gap-3">
              {t.types.map((type, i) => (
                <span
                  key={i}
                  className="cursor-default rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-200 hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.7)]"
                >
                  {type}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

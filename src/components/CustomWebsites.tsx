import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const content = {
  vi: {
    imageAlt: 'Lập trình website theo yêu cầu',
    commit: 'Cam kết',
    commitValue: 'Theo đúng yêu cầu',
    eyebrow: 'May đo riêng',
    title: ['Website may đo riêng', 'cho từng nhu cầu'],
    desc: 'Dù bạn là một cửa hàng nhỏ cần trang bán hàng, một doanh nghiệp cần website giới thiệu công ty, hay một đơn vị cần hệ thống quản trị riêng — tôi đều có thể hỗ trợ bạn xây dựng một website hoàn chỉnh từ A đến Z.',
    features: [
      'Tư vấn ý tưởng và luồng nghiệp vụ',
      'Thiết kế giao diện (UI/UX) độc quyền',
      'Lập trình tính năng theo yêu cầu đặc thù',
      'Tối ưu SEO và tốc độ tải trang',
      'Tích hợp thanh toán, API bên thứ ba',
      'Deploy lên Hosting/VPS/Cloud server',
    ],
    types: ['Website Doanh nghiệp', 'Website Bán hàng', 'Landing Page', 'Hệ thống quản trị'],
  },
  en: {
    imageAlt: 'Custom website development',
    commit: 'Guaranteed',
    commitValue: 'Built to your spec',
    eyebrow: 'Tailor-made',
    title: ['Tailor-made websites', 'for every need'],
    desc: "Whether you're a small shop needing an online store, a company needing a corporate website, or a team needing its own admin system — I can help you build a complete website from A to Z.",
    features: [
      'Idea & business-flow consulting',
      'Unique UI/UX design',
      'Custom features for specific needs',
      'SEO & page-speed optimization',
      'Payment & third-party API integration',
      'Deploy to Hosting / VPS / Cloud',
    ],
    types: ['Business websites', 'Online stores', 'Landing pages', 'Admin systems'],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function CustomWebsites() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section className="relative border-y border-slate-200 bg-slate-50 overflow-hidden py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="w-full lg:w-1/2"
          >
            <div className="relative">

              <div className="relative rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80"
                    alt={t.imageAlt}
                    className="aspect-[4/3] w-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </div>

              <div
                className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-md sm:block md:-right-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-sm font-bold text-emerald-600">
                    100%
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">{t.commit}</p>
                    <p className="font-bold text-slate-900">{t.commitValue}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-5 text-sm font-semibold text-brand-600">
              {t.eyebrow}
            </div>
            <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
              {t.title[0]} <br />
              <span className="text-brand-600">{t.title[1]}</span>
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-600">{t.desc}</p>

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
                  <div className="mt-0.5 rounded-full border border-brand-200 bg-brand-50 p-1 text-brand-600">
                    <Check size={13} strokeWidth={3} />
                  </div>
                  <span className="font-medium text-slate-700">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-wrap gap-3">
              {t.types.map((type, i) => (
                <span
                  key={i}
                  className="cursor-default rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-brand-200 hover:text-brand-600"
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

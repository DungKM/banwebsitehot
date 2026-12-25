import { motion } from 'motion/react';
import { MonitorSmartphone, Code2, HeartHandshake, PackageCheck, Clock, Rocket, ArrowRight } from 'lucide-react';
import SpotlightCard from './ui/SpotlightCard';
import { useLang } from '../i18n/LanguageContext';
import { tone } from './ui/tones';

const icons = [MonitorSmartphone, Code2, HeartHandshake, PackageCheck, Clock, Rocket];

const content = {
  vi: {
    eyebrow: 'Vì sao chọn tôi',
    title: ['Tại sao bạn nên chọn ', 'dịch vụ của tôi?'],
    desc: 'Tôi không chỉ viết code — tôi mang đến giải pháp tối ưu nhất cho nhu cầu của bạn với sự tận tâm và chuyên nghiệp.',
    cta: 'Trao đổi ngay',
    benefits: [
      { title: 'Giao diện đẹp, chuẩn responsive', desc: 'Hiển thị hoàn hảo trên mọi thiết bị từ điện thoại đến màn hình lớn.' },
      { title: 'Code sạch, dễ nâng cấp', desc: 'Cấu trúc code rõ ràng, tuân thủ best practices, dễ dàng bảo trì sau này.' },
      { title: 'Hỗ trợ tận tình', desc: 'Luôn lắng nghe và giải đáp mọi thắc mắc của khách hàng trong suốt quá trình làm việc.' },
      { title: 'Bàn giao đầy đủ', desc: 'Giao toàn bộ source code, database và tài sản liên quan khi hoàn thành.' },
      { title: 'Đúng tiến độ (Deadline)', desc: 'Cam kết hoàn thành dự án nhanh chóng, đúng thời hạn đã thỏa thuận.' },
      { title: 'Hỗ trợ deploy & HDSD', desc: 'Đưa website lên mạng và hướng dẫn bạn cách quản trị chi tiết.' },
    ],
  },
  en: {
    eyebrow: 'Why me',
    title: ['Why choose ', 'my services?'],
    desc: "I don't just write code — I deliver the best solution for your needs, with care and professionalism.",
    cta: "Let's talk",
    benefits: [
      { title: 'Beautiful, responsive UI', desc: 'Looks great on every device, from phones to large screens.' },
      { title: 'Clean, scalable code', desc: 'Well-structured code following best practices — easy to maintain later.' },
      { title: 'Dedicated support', desc: 'I listen and answer every question throughout the whole project.' },
      { title: 'Complete handover', desc: 'You receive all source code, the database and related assets on completion.' },
      { title: 'On-time delivery', desc: 'Committed to finishing fast and meeting the agreed deadline.' },
      { title: 'Deployment & user guide', desc: 'I take your website live and show you exactly how to manage it.' },
    ],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Benefits() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section className="relative py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-3">
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="mb-5 text-sm font-semibold text-brand-600"
            >
              {t.eyebrow}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="mb-6 text-3xl font-bold leading-tight text-slate-900 md:text-4xl"
            >
              {t.title[0]}
              <span className="text-brand-600">{t.title[1]}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-8 text-lg leading-relaxed text-slate-600"
            >
              {t.desc}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
            >
              <div className="inline-block">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 hover:bg-brand-700 px-6 py-3 font-semibold text-white"
                >
                  {t.cta}
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {t.benefits.map((benefit, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease }}
                >
                  <SpotlightCard className="h-full p-6">
                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${tone(index).soft}`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-slate-900">{benefit.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{benefit.desc}</p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

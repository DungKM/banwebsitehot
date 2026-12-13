import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { MessageSquare, Lightbulb, Code2, MonitorPlay, Rocket, Headphones } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { useLang } from '../i18n/LanguageContext';

const icons = [MessageSquare, Lightbulb, Code2, MonitorPlay, Rocket, Headphones];

const content = {
  vi: {
    eyebrow: 'Quy trình',
    title: ['Quy trình ', 'làm việc'],
    desc: 'Minh bạch, rõ ràng và chuyên nghiệp trong từng giai đoạn thực hiện dự án.',
    step: 'Bước',
    steps: [
      { title: 'Tiếp nhận yêu cầu', desc: 'Trao đổi chi tiết về ý tưởng, tính năng, giao diện và thời gian hoàn thành mong muốn.' },
      { title: 'Tư vấn giải pháp', desc: 'Đề xuất công nghệ phù hợp, chốt tính năng, báo giá và lên kế hoạch thực hiện.' },
      { title: 'Thiết kế & Lập trình', desc: 'Tiến hành code giao diện và chức năng. Cập nhật tiến độ thường xuyên cho khách hàng.' },
      { title: 'Demo & Chỉnh sửa', desc: 'Gửi bản demo để khách hàng trải nghiệm và thực hiện các chỉnh sửa theo yêu cầu.' },
      { title: 'Deploy & Bàn giao', desc: 'Đưa website lên server thực tế, cấu hình domain, bàn giao source code và tài liệu.' },
      { title: 'Hỗ trợ sau bàn giao', desc: 'Bảo hành lỗi code, hướng dẫn sử dụng và hỗ trợ giải đáp thắc mắc khi vận hành.' },
    ],
  },
  en: {
    eyebrow: 'Process',
    title: ['How I ', 'work'],
    desc: 'Transparent, clear and professional at every stage of your project.',
    step: 'Step',
    steps: [
      { title: 'Requirements', desc: 'We discuss your idea, features, design and desired timeline in detail.' },
      { title: 'Solution & quote', desc: 'I propose the right tech stack, lock in features, send a quote and plan the work.' },
      { title: 'Design & development', desc: 'I build the interface and features, with regular progress updates.' },
      { title: 'Demo & revisions', desc: 'You try a live demo and I make the changes you request.' },
      { title: 'Deploy & handover', desc: 'Your site goes live on a real server with domain setup, plus full source code and docs.' },
      { title: 'After-launch support', desc: 'Bug-fix warranty, usage guidance and answers to any questions while you operate.' },
    ],
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Workflow() {
  const { lang } = useLang();
  const t = content[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="workflow" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title[0]}
              <span className="text-shine">{t.title[1]}</span>
            </>
          }
          desc={t.desc}
        />

        <div ref={ref} className="relative mx-auto max-w-5xl">
          {/* Trục thời gian: nền + phần sáng chạy theo cuộn */}
          <div className="absolute bottom-0 left-6 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-0 left-6 top-0 w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-blue-500 to-indigo-500 shadow-[0_0_14px_rgba(56,189,248,0.9)] md:left-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {t.steps.map((step, index) => {
              const Icon = icons[index];
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex md:items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="absolute left-6 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-cyan-400/40 bg-ink-900 text-cyan-300 shadow-[0_0_28px_-4px_rgba(56,189,248,0.8)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <Icon size={20} />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease }}
                    className={`ml-16 w-full md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}
                  >
                    <SpotlightCard className="p-6">
                      <span className="mb-2 block font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/70">
                        {t.step} {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-400">{step.desc}</p>
                    </SpotlightCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

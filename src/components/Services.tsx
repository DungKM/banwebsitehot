import { motion } from 'motion/react';
import { Layout, Code, Server, GraduationCap, FileText, Wrench, ArrowUpRight } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { useLang } from '../i18n/LanguageContext';

const items = [
  { icon: Layout, accent: 'from-cyan-400 to-blue-500' },
  { icon: Code, accent: 'from-blue-500 to-indigo-500' },
  { icon: Server, accent: 'from-indigo-500 to-violet-500' },
  { icon: GraduationCap, accent: 'from-teal-400 to-cyan-500' },
  { icon: FileText, accent: 'from-sky-400 to-blue-600' },
  { icon: Wrench, accent: 'from-violet-500 to-indigo-600' },
];

const content = {
  vi: {
    eyebrow: 'Dịch vụ',
    title: ['Dịch vụ ', 'chuyên nghiệp'],
    desc: 'Giải pháp toàn diện từ khâu lên ý tưởng, thiết kế, lập trình đến vận hành website.',
    services: [
      {
        title: 'Thiết kế website theo yêu cầu',
        description: 'Lên ý tưởng và thiết kế giao diện UI/UX hiện đại, chuẩn responsive, phù hợp với thương hiệu của bạn.',
      },
      {
        title: 'Lập trình website hoàn chỉnh',
        description: 'Code frontend & backend với các công nghệ mới nhất. Đảm bảo hiệu năng cao và bảo mật tốt.',
      },
      {
        title: 'Deploy website cho khách',
        description: 'Đưa website lên môi trường internet (hosting, VPS, cloud) và cấu hình tên miền hoàn chỉnh.',
      },
      {
        title: 'Nhận làm đồ án website',
        description: 'Hỗ trợ sinh viên làm đồ án môn học, đồ án tốt nghiệp với source code sạch, dễ hiểu và đúng yêu cầu.',
      },
      {
        title: 'Hỗ trợ viết báo cáo / tài liệu',
        description: 'Viết tài liệu mô tả hệ thống, hướng dẫn sử dụng, báo cáo đồ án chi tiết và chuyên nghiệp.',
      },
      {
        title: 'Bảo trì & Nâng cấp',
        description: 'Sửa lỗi, tối ưu tốc độ, thêm tính năng mới cho website đang hoạt động của bạn.',
      },
    ],
  },
  en: {
    eyebrow: 'Services',
    title: ['Professional ', 'services'],
    desc: 'A complete solution — from ideation and design to development and running your website.',
    services: [
      {
        title: 'Custom website design',
        description: 'Ideation and modern, fully responsive UI/UX design that fits your brand.',
      },
      {
        title: 'Full website development',
        description: 'Frontend & backend built with modern technologies, with high performance and solid security.',
      },
      {
        title: 'Deployment for clients',
        description: 'Getting your website live (hosting, VPS, cloud) with a fully configured domain.',
      },
      {
        title: 'Student web projects',
        description: 'Help with coursework and graduation projects — clean, easy-to-understand code that meets every requirement.',
      },
      {
        title: 'Reports & documentation',
        description: 'System documentation, user guides and detailed, professional project reports.',
      },
      {
        title: 'Maintenance & upgrades',
        description: 'Bug fixes, speed optimization and new features for your existing website.',
      },
    ],
  },
};

export default function Services() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="services" className="relative py-28">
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, accent }, index) => {
            const service = t.services[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full p-8">
                  <div className="mb-8 flex items-start justify-between">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${accent} opacity-50 blur-lg transition-opacity duration-500 group-hover:opacity-90`}
                      />
                      <div
                        className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}
                      >
                        <Icon size={26} />
                      </div>
                    </div>
                    <span className="font-mono text-sm text-slate-600 transition-colors group-hover:text-cyan-300/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-white">
                    {service.title}
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 -translate-x-1 translate-y-1 text-cyan-300 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="leading-relaxed text-slate-400">{service.description}</p>
                  <div className="mt-6 h-px w-12 bg-gradient-to-r from-cyan-400 to-transparent transition-all duration-700 group-hover:w-full" />
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

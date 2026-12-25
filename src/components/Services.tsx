import { motion } from 'motion/react';
import { Layout, Code, Server, ShoppingCart, FileText, Wrench } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { useLang } from '../i18n/LanguageContext';
import { tone } from './ui/tones';

const items = [
  { icon: Layout },
  { icon: Code },
  { icon: Server },
  { icon: ShoppingCart },
  { icon: FileText },
  { icon: Wrench },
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
        title: 'Website bán hàng online',
        description: 'Cửa hàng online đầy đủ giỏ hàng, thanh toán, quản lý đơn — chủ shop dễ dàng tự quản trị.',
      },
      {
        title: 'Hỗ trợ viết báo cáo / tài liệu',
        description: 'Viết tài liệu mô tả hệ thống, hướng dẫn sử dụng và báo cáo kỹ thuật chi tiết, chuyên nghiệp.',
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
        title: 'Online stores',
        description: 'Complete online shops with cart, checkout and order management — easy for owners to run themselves.',
      },
      {
        title: 'Reports & documentation',
        description: 'System documentation, user guides and detailed, professional technical reports.',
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
    <section id="services" className="relative border-y border-slate-200 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title[0]}
              <span className="text-brand-600">{t.title[1]}</span>
            </>
          }
          desc={t.desc}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon }, index) => {
            const service = t.services[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
               
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full p-8">
                  <div className="mb-8 flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${tone(index).soft}`}>
                      <Icon size={26} />
                    </div>
                    <span className="text-sm text-slate-400 transition-colors group-hover:text-brand-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="leading-relaxed text-slate-600">{service.description}</p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

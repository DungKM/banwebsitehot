import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { pick, useLang, type Text } from '../i18n/LanguageContext';

type Project = {
  title: Text;
  type: Text;
  desc: Text;
  image: string;
  imagePosition?: string;
  tags: string[];
  demoUrl: string;
};

const projects: Project[] = [
  {
    title: 'Ommicom',
    type: { vi: 'Website Doanh nghiệp', en: 'Business Website' },
    desc: {
      vi: 'Hệ thống website doanh nghiệp với giao diện hiện đại, quản trị nội dung linh hoạt và tối ưu trải nghiệm người dùng.',
      en: 'A business website platform with a modern interface, flexible content management and an optimized user experience.',
    },
    image: '/projects/ommicom.jpg',
    tags: ['Laravel', 'Vue.js', 'Tailwind'],
    demoUrl: 'https://ommicom.com/',
  },
  {
    title: { vi: 'Hồ sơ điện tử E-Records', en: 'E-Records Health Platform' },
    type: { vi: 'Nền tảng Y tế số', en: 'Digital Health Platform' },
    desc: {
      vi: 'Giải pháp chuyển đổi số cho cơ sở y tế: phần mềm quản lý bệnh viện (HIS), bệnh án điện tử (EMR), trạm y tế số, kiosk đón tiếp và Zalo Mini App cho người bệnh.',
      en: 'Digital transformation for healthcare: hospital information system (HIS), electronic medical records (EMR), digital health stations, self-service kiosks and a Zalo Mini App for patients.',
    },
    image: '/projects/hosodientu.jpg',
    tags: ['Next.js', 'HIS / EMR', 'HL7 FHIR'],
    demoUrl: 'https://hosodientu.vn/',
  },
  {
    title: 'Printcart',
    type: { vi: 'Nền tảng Web-to-Print', en: 'Web-to-Print Platform' },
    desc: {
      vi: 'Giải pháp toàn diện cho ngành in ấn trực tuyến, tích hợp công cụ thiết kế và quản lý đơn hàng chuyên sâu.',
      en: 'A complete online printing solution with a built-in product design tool and in-depth order management.',
    },
    image: '/projects/printcart.jpg',
    tags: ['Next.js 14', 'Laravel', 'React'],
    demoUrl: 'https://www.printcart.com/',
  },
];

const content = {
  vi: {
    eyebrow: 'Dự án',
    title: ['Dự án ', 'tiêu biểu'],
    desc: 'Một số dự án website tôi đã thực hiện cho khách hàng.',
    imageAlt: 'Giao diện trang chủ',
    view: 'Xem Website',
    more: 'Và nhiều dự án khác. Liên hệ để xem thêm',
  },
  en: {
    eyebrow: 'Projects',
    title: ['Featured ', 'projects'],
    desc: "A selection of websites I've built for clients.",
    imageAlt: 'Homepage of',
    view: 'Visit website',
    more: 'And many more. Get in touch to see them',
  },
};

export default function Projects() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="projects" className="relative py-20 md:py-24">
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

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.demoUrl}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md hover:border-brand-200">
                  <div className="relative h-56 overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={project.image}
                      alt={`${t.imageAlt} ${pick(project.title, lang)}`}
                      className={`h-full w-full object-cover object-top ${project.imagePosition ?? ''} transition-transform duration-700 ease-out group-hover:scale-105`}
                      loading="lazy"
                    />
                    <span className="absolute bottom-3 left-4 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                      {pick(project.type, lang)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-xl font-bold text-slate-900">{pick(project.title, lang)}</h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600">{pick(project.desc, lang)}</p>

                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border border-brand-600 py-2.5 text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-50"
                    >
                      <ExternalLink size={16} />
                      {t.view}
                    </a>
                  </div>
                </article>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-semibold text-brand-600 transition-colors hover:text-brand-600"
          >
            {t.more}
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

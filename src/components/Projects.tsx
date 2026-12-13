import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Tilt from './ui/Tilt';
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
    desc: 'Một số dự án website tôi đã thực hiện cho khách hàng và sinh viên.',
    imageAlt: 'Giao diện trang chủ',
    view: 'Xem Website',
    more: 'Và nhiều dự án khác. Liên hệ để xem thêm',
  },
  en: {
    eyebrow: 'Projects',
    title: ['Featured ', 'projects'],
    desc: "A selection of websites I've built for clients and students.",
    imageAlt: 'Homepage of',
    view: 'Visit website',
    more: 'And many more. Get in touch to see them',
  },
};

export default function Projects() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section id="projects" className="relative py-28">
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

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.demoUrl}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Tilt max={7} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/90 transition-[border-color,box-shadow] duration-500 hover:border-cyan-400/30 hover:shadow-[0_20px_60px_-20px_rgba(56,189,248,0.45)]">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${t.imageAlt} ${pick(project.title, lang)}`}
                      className={`h-full w-full object-cover object-top ${project.imagePosition ?? ''} transition-transform duration-700 ease-out group-hover:scale-105`}
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900 via-ink-900/50 to-transparent" />
                    <div className="absolute inset-0 bg-cyan-500/10 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-4 rounded-full border border-cyan-400/20 bg-ink-950/85 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-lg">
                      {pick(project.type, lang)}
                    </span>
                    <span className="absolute bottom-3 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-ink-950 opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-xl font-bold text-white">{pick(project.title, lang)}</h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400">{pick(project.desc, lang)}</p>

                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine flex items-center justify-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/[0.07] py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/15"
                    >
                      <ExternalLink size={16} />
                      {t.view}
                    </a>
                  </div>
                </article>
              </Tilt>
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
            className="group inline-flex items-center gap-2 font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
          >
            {t.more}
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

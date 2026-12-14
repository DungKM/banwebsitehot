import {
  MonitorSmartphone,
  ServerCog,
  ShoppingBag,
  CloudCog,
  FileText,
  type LucideIcon,
} from 'lucide-react';
import type { Lang, Text } from '../i18n/LanguageContext';

/**
 * Dữ liệu phần "Kỹ năng" (song ngữ).
 * Chuỗi thường = giống nhau ở cả 2 ngôn ngữ; { vi, en } = có bản dịch riêng.
 * Chỉnh `level` (0–100), mô tả và các điểm mạnh cho đúng với bạn.
 */
export type Skill = {
  name: Text;
  level: number;
  desc: Text;
  points: Text[];
};

export type SkillCategory = {
  id: string;
  label: Text;
  icon: LucideIcon;
  summary: Text;
  abilities: Text[];
  skills: Skill[];
};

export function levelLabel(level: number, lang: Lang) {
  if (level >= 90) return lang === 'vi' ? 'Chuyên sâu' : 'Expert';
  if (level >= 80) return lang === 'vi' ? 'Thành thạo' : 'Advanced';
  return lang === 'vi' ? 'Vững' : 'Proficient';
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: MonitorSmartphone,
    summary: {
      vi: 'Xây dựng giao diện đẹp, mượt, hiển thị chuẩn trên mọi thiết bị và thân thiện với SEO.',
      en: 'Beautiful, smooth interfaces that look right on every device and are SEO-friendly.',
    },
    abilities: [
      {
        vi: 'Chuyển bản thiết kế (Figma, ảnh mẫu) thành giao diện chính xác từng chi tiết',
        en: 'Turn designs (Figma, mockups) into pixel-perfect interfaces',
      },
      { vi: 'Hiệu ứng chuyển động mượt, tương tác hiện đại', en: 'Smooth animations and modern interactions' },
      { vi: 'Tối ưu tốc độ tải trang và điểm Core Web Vitals', en: 'Optimize page speed and Core Web Vitals' },
      { vi: 'SEO on-page: meta, sitemap, dữ liệu cấu trúc', en: 'On-page SEO: meta tags, sitemaps, structured data' },
    ],
    skills: [
      {
        name: 'HTML5 / CSS3',
        level: 95,
        desc: {
          vi: 'Nền tảng vững để dựng giao diện chuẩn semantic, dễ truy cập.',
          en: 'A solid foundation for semantic, accessible interfaces.',
        },
        points: ['Semantic HTML', 'Flexbox & Grid', 'Animation'],
      },
      {
        name: 'Tailwind CSS',
        level: 92,
        desc: {
          vi: 'Dựng giao diện nhanh, đồng bộ, responsive và hỗ trợ dark mode.',
          en: 'Fast, consistent, responsive UIs with dark mode support.',
        },
        points: ['Responsive', 'Design system', 'Dark mode'],
      },
      {
        name: 'React',
        level: 90,
        desc: {
          vi: 'Xây dựng ứng dụng web nhiều tương tác với component tái sử dụng.',
          en: 'Highly interactive web apps built from reusable components.',
        },
        points: ['Hooks & Context', 'React Router', 'Form & validation'],
      },
      {
        name: 'JavaScript / TypeScript',
        level: 88,
        desc: {
          vi: 'Viết logic phía client rõ ràng, an toàn kiểu dữ liệu, dễ bảo trì.',
          en: 'Clear, type-safe, maintainable client-side logic.',
        },
        points: ['ES6+', 'Async / API', 'Type-safe'],
      },
      {
        name: 'Next.js',
        level: 85,
        desc: {
          vi: 'Render phía server cho website cần SEO tốt và tải cực nhanh.',
          en: 'Server-side rendering for SEO-critical, lightning-fast websites.',
        },
        points: ['App Router', 'SSR / SSG', 'SEO & Metadata'],
      },
      {
        name: 'Vue.js',
        level: 80,
        desc: {
          vi: 'Giao diện tương tác, kết hợp mượt với backend Laravel.',
          en: 'Interactive interfaces that pair seamlessly with a Laravel backend.',
        },
        points: ['Composition API', 'Pinia', 'Vue + Laravel'],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & API',
    icon: ServerCog,
    summary: {
      vi: 'Xây dựng hệ thống phía máy chủ ổn định, bảo mật và dễ mở rộng khi doanh nghiệp phát triển.',
      en: 'Stable, secure server-side systems that scale as your business grows.',
    },
    abilities: [
      { vi: 'Phân tích nghiệp vụ và thiết kế cơ sở dữ liệu', en: 'Business analysis and database design' },
      { vi: 'Xây dựng REST API cho website và ứng dụng di động', en: 'REST APIs for websites and mobile apps' },
      { vi: 'Đăng nhập, phân quyền người dùng, bảo mật dữ liệu', en: 'Authentication, user roles and data security' },
      {
        vi: 'Tích hợp cổng thanh toán, email, API bên thứ ba',
        en: 'Payment gateway, email and third-party API integration',
      },
    ],
    skills: [
      {
        name: 'Laravel',
        level: 88,
        desc: {
          vi: 'Framework chính để làm trang quản trị, API và website nghiệp vụ.',
          en: 'My main framework for admin panels, APIs and business websites.',
        },
        points: ['Eloquent ORM', { vi: 'Auth & phân quyền', en: 'Auth & roles' }, 'Queue & Mail'],
      },
      {
        name: 'PHP',
        level: 88,
        desc: {
          vi: 'Lập trình hướng đối tượng, mô hình MVC, code sạch dễ nâng cấp.',
          en: 'Object-oriented, MVC-structured, clean and upgradeable code.',
        },
        points: ['OOP', 'MVC', 'Composer'],
      },
      {
        name: 'MySQL',
        level: 85,
        desc: {
          vi: 'Thiết kế bảng, quan hệ dữ liệu và tối ưu truy vấn cho hệ thống lớn.',
          en: 'Schema design, relationships and query optimization for large systems.',
        },
        points: [
          { vi: 'Thiết kế CSDL', en: 'Schema design' },
          { vi: 'Tối ưu truy vấn', en: 'Query tuning' },
          { vi: 'Sao lưu', en: 'Backups' },
        ],
      },
      {
        name: { vi: 'REST API & Tích hợp', en: 'REST API & Integrations' },
        level: 85,
        desc: {
          vi: 'Kết nối website với cổng thanh toán, vận chuyển, dịch vụ bên ngoài.',
          en: 'Connecting websites to payment, shipping and external services.',
        },
        points: [{ vi: 'Cổng thanh toán', en: 'Payment gateways' }, 'OAuth', 'Webhook'],
      },
      {
        name: 'Node.js / Express',
        level: 78,
        desc: {
          vi: 'Xây dựng API nhẹ, nhanh và các tính năng thời gian thực.',
          en: 'Lightweight, fast APIs and real-time features.',
        },
        points: ['REST API', 'Middleware', 'Realtime'],
      },
    ],
  },
  {
    id: 'cms',
    label: { vi: 'CMS & Bán hàng', en: 'CMS & E-commerce' },
    icon: ShoppingBag,
    summary: {
      vi: 'Website bán hàng và website nội dung mà chủ shop có thể tự quản trị dễ dàng.',
      en: 'Online stores and content sites that owners can easily manage themselves.',
    },
    abilities: [
      {
        vi: 'Website bán hàng trọn vẹn: giỏ hàng, thanh toán, quản lý đơn',
        en: 'Complete online stores: cart, checkout, order management',
      },
      { vi: 'Tùy biến theme & plugin theo yêu cầu riêng', en: 'Custom themes & plugins for specific needs' },
      {
        vi: 'Trang quản trị dễ dùng cho người không rành kỹ thuật',
        en: 'Admin panels that non-technical users find easy',
      },
      {
        vi: 'Giải pháp Web-to-Print: khách tự thiết kế sản phẩm in',
        en: 'Web-to-Print: customers design their own print products',
      },
    ],
    skills: [
      {
        name: 'WordPress',
        level: 90,
        desc: {
          vi: 'Từ website giới thiệu đến hệ thống nội dung lớn, tùy biến sâu.',
          en: 'From brochure sites to large, deeply customized content platforms.',
        },
        points: ['Custom theme', 'Custom plugin', 'Page builder'],
      },
      {
        name: 'WooCommerce',
        level: 88,
        desc: {
          vi: 'Cửa hàng online đầy đủ tính năng, tối ưu luồng mua hàng.',
          en: 'Full-featured online stores with an optimized checkout flow.',
        },
        points: [
          { vi: 'Sản phẩm & biến thể', en: 'Products & variants' },
          { vi: 'Thanh toán & vận chuyển', en: 'Payments & shipping' },
          { vi: 'Tùy biến checkout', en: 'Custom checkout' },
        ],
      },
      {
        name: 'Web-to-Print',
        level: 80,
        desc: {
          vi: 'Tích hợp công cụ thiết kế sản phẩm trực tuyến cho ngành in ấn.',
          en: 'Online product-design tools integrated for the printing industry.',
        },
        points: [
          'Product designer',
          { vi: 'Quản lý đơn in', en: 'Print order management' },
          { vi: 'Tích hợp nền tảng', en: 'Platform integration' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    label: { vi: 'Deploy & Vận hành', en: 'Deploy & DevOps' },
    icon: CloudCog,
    summary: {
      vi: 'Đưa website lên internet an toàn, chạy ổn định và luôn sẵn sàng bảo trì.',
      en: 'Getting websites online safely, running reliably and always maintainable.',
    },
    abilities: [
      { vi: 'Cấu hình hosting, VPS, tên miền và chứng chỉ SSL', en: 'Hosting, VPS, domain and SSL setup' },
      { vi: 'Triển khai lên cloud, tự động hóa quy trình deploy', en: 'Cloud deployment and automated pipelines' },
      { vi: 'Sao lưu, giám sát và khắc phục sự cố', en: 'Backups, monitoring and incident fixing' },
      { vi: 'Bảo trì, nâng cấp website đang hoạt động', en: 'Maintaining and upgrading live websites' },
    ],
    skills: [
      {
        name: 'Hosting / cPanel',
        level: 90,
        desc: {
          vi: 'Đưa website lên hosting phổ thông nhanh gọn, cấu hình chuẩn.',
          en: 'Quick, properly configured deployment on shared hosting.',
        },
        points: [
          { vi: 'Upload & cấu hình', en: 'Upload & config' },
          { vi: 'Email tên miền', en: 'Domain email' },
          { vi: 'Sao lưu', en: 'Backups' },
        ],
      },
      {
        name: 'Domain, DNS & SSL',
        level: 90,
        desc: {
          vi: 'Trỏ tên miền, cài HTTPS, cấu hình bản ghi DNS chính xác.',
          en: 'Domain pointing, HTTPS setup and accurate DNS records.',
        },
        points: ['DNS records', 'HTTPS', { vi: 'Chuyển hướng', en: 'Redirects' }],
      },
      {
        name: 'Git & GitHub',
        level: 88,
        desc: {
          vi: 'Quản lý mã nguồn rõ ràng, bàn giao source code minh bạch.',
          en: 'Clean version control and transparent source code handover.',
        },
        points: ['Branching', 'Code review', 'CI/CD'],
      },
      {
        name: 'Vercel / Cloud',
        level: 82,
        desc: {
          vi: 'Deploy ứng dụng hiện đại lên cloud với tốc độ cao toàn cầu.',
          en: 'Deploying modern apps to the cloud with global speed.',
        },
        points: ['Auto deploy', { vi: 'Biến môi trường', en: 'Env variables' }, 'CDN'],
      },
      {
        name: 'VPS Linux & Nginx',
        level: 80,
        desc: {
          vi: 'Tự dựng máy chủ riêng, tối ưu hiệu năng và bảo mật.',
          en: 'Self-managed servers tuned for performance and security.',
        },
        points: ['Ubuntu', 'Nginx / Apache', 'PM2 / Supervisor'],
      },
    ],
  },
  {
    id: 'docs',
    label: { vi: 'Phân tích & Tài liệu', en: 'Analysis & Docs' },
    icon: FileText,
    summary: {
      vi: 'Không chỉ viết code — hỗ trợ trọn vẹn từ phân tích yêu cầu đến tài liệu bàn giao.',
      en: 'More than code — full support from requirements analysis to handover documentation.',
    },
    abilities: [
      { vi: 'Phân tích yêu cầu, vẽ sơ đồ luồng nghiệp vụ', en: 'Requirements analysis and business-flow diagrams' },
      { vi: 'Phác thảo giao diện (wireframe) trước khi lập trình', en: 'Wireframing before development' },
      { vi: 'Viết báo cáo, tài liệu kỹ thuật chi tiết', en: 'Project reports and detailed technical docs' },
      { vi: 'Hướng dẫn sử dụng và đào tạo quản trị website', en: 'User guides and admin training' },
    ],
    skills: [
      {
        name: { vi: 'Viết báo cáo & tài liệu', en: 'Reports & documentation' },
        level: 90,
        desc: {
          vi: 'Báo cáo kỹ thuật, tài liệu mô tả hệ thống, hướng dẫn sử dụng.',
          en: 'Project reports, system documentation and user guides.',
        },
        points: [
          { vi: 'Báo cáo kỹ thuật', en: 'Technical reports' },
          { vi: 'Tài liệu API', en: 'API docs' },
          { vi: 'Hướng dẫn sử dụng', en: 'User guides' },
        ],
      },
      {
        name: { vi: 'Phân tích hệ thống', en: 'System analysis' },
        level: 85,
        desc: {
          vi: 'Mô hình hóa hệ thống bằng các sơ đồ chuẩn, dễ trình bày.',
          en: 'Modeling systems with standard, presentation-ready diagrams.',
        },
        points: ['Use case', 'ERD', 'Sequence diagram'],
      },
      {
        name: 'UI/UX Design',
        level: 78,
        desc: {
          vi: 'Thiết kế bố cục, trải nghiệm người dùng hợp lý và hiện đại.',
          en: 'Sensible, modern layouts and user experiences.',
        },
        points: ['Wireframe', 'Figma', 'User flow'],
      },
    ],
  },
];

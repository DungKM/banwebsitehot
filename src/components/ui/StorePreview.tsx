// AI-generated
import { Backpack, Headphones, Search, Shirt, ShoppingCart, Watch } from 'lucide-react';
import { useSeason } from '../../season/SeasonContext';
import { useLang } from '../../i18n/LanguageContext';
import { tone } from './tones';

const icons = [Shirt, Backpack, Watch, Headphones];

const content = {
  vi: {
    label: 'Minh họa giao diện một website bán hàng',
    shop: 'Cửa hàng của bạn',
    nav: ['Sản phẩm', 'Khuyến mãi', 'Liên hệ'],
    banner: { default: 'Bộ sưu tập mới', noel: 'Ưu đãi Giáng sinh', tet: 'Sắm Tết' },
    bannerDesc: 'Giao hàng toàn quốc',
    buy: 'Mua ngay',
    products: [
      ['Áo thun', '199.000đ'],
      ['Ba lô', '459.000đ'],
      ['Đồng hồ', '890.000đ'],
      ['Tai nghe', '650.000đ'],
    ],
  },
  en: {
    label: 'Illustration of an online store',
    shop: 'Your store',
    nav: ['Products', 'Sale', 'Contact'],
    banner: { default: 'New collection', noel: 'Christmas deals', tet: 'New Year shopping' },
    bannerDesc: 'Nationwide delivery',
    buy: 'Shop now',
    products: [
      ['T-shirt', '$9'],
      ['Backpack', '$19'],
      ['Watch', '$36'],
      ['Headphones', '$27'],
    ],
  },
};

/** Hình minh họa một website bán hàng trong phần Hero (không tương tác). */
export default function StorePreview() {
  const { lang } = useLang();
  const t = content[lang];
  const season = useSeason();

  return (
    <div role="img" aria-label={t.label} className="select-none overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-lg">
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
        {['bg-rose-400', 'bg-amber-400', 'bg-emerald-400'].map((color) => (
          <span key={color} className={`h-2.5 w-2.5 rounded-full ${color}`} />
        ))}
        <span className="ml-3 h-5 flex-1 rounded bg-white" />
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-3.5">
        <span className="text-sm font-bold text-slate-900">{t.shop}</span>
        <div className="hidden gap-4 text-xs text-slate-600 sm:flex">
          {t.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="flex gap-3 text-slate-600">
          <Search size={16} />
          <ShoppingCart size={16} />
        </div>
      </div>

      <div className={`flex items-center justify-between gap-4 px-5 py-6 ${season === 'noel' ? 'bg-emerald-100' : 'bg-amber-100'}`}>
        <div>
          <p className="text-xl font-bold text-slate-900">{t.banner[season]}</p>
          <p className="mt-1 text-sm text-slate-700">{t.bannerDesc}</p>
        </div>
        <span className="shrink-0 rounded-md bg-brand-600 px-4 py-2 text-xs font-semibold text-white">{t.buy}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
        {t.products.map(([name, price], i) => {
          const Icon = icons[i];
          return (
            <div key={name}>
              <div className={`grid aspect-square place-items-center rounded-lg ${tone(i + 1).soft}`}>
                <Icon size={34} strokeWidth={1.5} />
              </div>
              <p className="mt-2 text-xs text-slate-600">{name}</p>
              <p className="text-sm font-semibold text-slate-900">{price}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

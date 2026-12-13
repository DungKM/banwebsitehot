import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'vi' | 'en';

/** Một đoạn chữ: hoặc giống nhau ở cả 2 ngôn ngữ, hoặc có bản riêng cho từng ngôn ngữ. */
export type Text = string | { vi: string; en: string };

export const pick = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang]);

const STORAGE_KEY = 'bernard-dev-lang';

const meta: Record<Lang, { title: string; description: string }> = {
  vi: {
    title: 'Bernard Dev — Thiết kế & Lập trình Website',
    description:
      'Dịch vụ thiết kế & lập trình website trọn gói: website doanh nghiệp, bán hàng, landing page, đồ án sinh viên. Bàn giao source code, hỗ trợ deploy.',
  },
  en: {
    title: 'Bernard Dev — Web Design & Development',
    description:
      'End-to-end web design & development: business websites, online stores, landing pages and student projects. Full source code handover and deployment support.',
  },
};

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readSavedLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // localStorage có thể bị chặn (chế độ ẩn danh...) — dùng mặc định
  }
  return 'vi';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readSavedLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // bỏ qua nếu không lưu được
    }
  }, []);

  const toggle = useCallback(() => setLang(lang === 'vi' ? 'en' : 'vi'), [lang, setLang]);

  // Đồng bộ ngôn ngữ trang, tiêu đề tab và mô tả SEO
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta[lang].description);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, toggle }), [lang, setLang, toggle]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang phải được dùng bên trong <LanguageProvider>');
  return ctx;
}

import { useEffect, useRef, useState } from 'react';
import { useLang, type Lang } from '../../i18n/LanguageContext';

type Token = { t: string; c: string };

const KW = 'text-violet-400';
const STR = 'text-emerald-300';
const PROP = 'text-sky-300';
const COMMENT = 'text-slate-500 italic';
const VAL = 'text-amber-300';
const PUNC = 'text-slate-400';
const FN = 'text-cyan-300';

const statusText: Record<Lang, string> = {
  vi: "'Sẵn sàng nhận dự án'",
  en: "'Open for new projects'",
};

const buildLines = (lang: Lang): Token[][] => [
  [{ t: '// developer.config.ts', c: COMMENT }],
  [{ t: 'const ', c: KW }, { t: 'developer', c: PROP }, { t: ' = {', c: PUNC }],
  [{ t: '  role', c: PROP }, { t: ': ', c: PUNC }, { t: "'Full-stack Web Dev'", c: STR }, { t: ',', c: PUNC }],
  [{ t: '  frontend', c: PROP }, { t: ': [', c: PUNC }, { t: "'React'", c: STR }, { t: ', ', c: PUNC }, { t: "'Next.js'", c: STR }, { t: ', ', c: PUNC }, { t: "'Vue'", c: STR }, { t: '],', c: PUNC }],
  [{ t: '  backend', c: PROP }, { t: ': [', c: PUNC }, { t: "'Laravel'", c: STR }, { t: ', ', c: PUNC }, { t: "'Node.js'", c: STR }, { t: '],', c: PUNC }],
  [{ t: '  cms', c: PROP }, { t: ': [', c: PUNC }, { t: "'WordPress'", c: STR }, { t: ', ', c: PUNC }, { t: "'WooCommerce'", c: STR }, { t: '],', c: PUNC }],
  [{ t: '  deploy', c: PROP }, { t: ': [', c: PUNC }, { t: "'VPS'", c: STR }, { t: ', ', c: PUNC }, { t: "'Hosting'", c: STR }, { t: ', ', c: PUNC }, { t: "'Cloud'", c: STR }, { t: '],', c: PUNC }],
  [{ t: '  sourceCode', c: PROP }, { t: ': ', c: PUNC }, { t: 'true', c: VAL }, { t: ',', c: PUNC }],
  [{ t: '  status', c: PROP }, { t: ': ', c: PUNC }, { t: statusText[lang], c: STR }, { t: ',', c: PUNC }],
  [{ t: '};', c: PUNC }],
  [],
  [{ t: 'await ', c: KW }, { t: 'developer', c: PROP }, { t: '.', c: PUNC }, { t: 'build', c: FN }, { t: '(', c: PUNC }, { t: 'yourIdea', c: VAL }, { t: ');', c: PUNC }],
];

const FINISHED = Number.MAX_SAFE_INTEGER;

/** Cửa sổ code tự gõ trong phần Hero. */
export default function CodeWindow() {
  const { lang } = useLang();
  const lines = buildLines(lang);
  const lineLengths = lines.map((l) => l.reduce((n, tok) => n + tok.t.length, 0));
  const totalChars = lineLengths.reduce((n, len) => n + len + 1, 0) - 1;

  // Lưu tổng số ký tự vào ref để vòng gõ phím luôn dùng giá trị mới khi đổi ngôn ngữ
  const totalRef = useRef(totalChars);
  totalRef.current = totalChars;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(FINISHED);
      return;
    }
    let id: number | undefined;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        setCount((c) => {
          if (c >= totalRef.current) {
            window.clearInterval(id);
            return FINISHED; // gõ xong: đổi ngôn ngữ sau đó sẽ hiện đầy đủ ngay
          }
          return c + 2;
        });
      }, 24);
    }, 900);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, []);

  let remaining = count;
  const done = count >= totalChars;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(56,189,248,0.35)]">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-500/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400">developer.config.ts</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-400/80">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          live
        </span>
      </div>

      <div className="no-scrollbar overflow-x-auto p-5 font-mono text-[11px] leading-6 sm:text-[13px]">
        {lines.map((line, li) => {
          const before = remaining;
          const len = lineLengths[li];
          const parts: { text: string; c: string }[] = [];
          let r = before;
          for (const tok of line) {
            if (r <= 0) break;
            const text = tok.t.slice(0, r);
            parts.push({ text, c: tok.c });
            r -= text.length;
          }
          const caretHere = done ? li === lines.length - 1 : before >= 0 && before <= len;
          remaining -= len + 1;

          return (
            <div key={li} className="flex whitespace-pre">
              <span className="mr-5 w-5 shrink-0 select-none text-right text-slate-600">{li + 1}</span>
              <span>
                {parts.map((p, pi) => (
                  <span key={pi} className={p.c}>
                    {p.text}
                  </span>
                ))}
                {caretHere && (
                  <span className="ml-px inline-block h-4 w-[7px] translate-y-[3px] animate-pulse bg-cyan-300" />
                )}
              </span>
            </div>
          );
        })}
      </div>

      {/* Vệt quét sáng */}
      <div className="animate-scan pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_42%,rgba(34,211,238,0.06)_50%,transparent_58%)]" />
    </div>
  );
}

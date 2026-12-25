// AI-generated
import { Snowflake } from 'lucide-react';
import { useSeason } from './SeasonContext';

const BULBS = ['#dc2626', '#f59e0b', '#16a34a', '#3b82f6'];

/** Dây đèn Noel treo dưới thanh menu. */
export function LightString() {
  if (useSeason() !== 'noel') return null;
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-7 w-full">
      <defs>
        <pattern id="noel-lights" width="192" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 1 Q48 17 96 1 Q144 17 192 1" fill="none" stroke="#166534" strokeWidth="1.5" />
          {[24, 72, 120, 168].map((x, i) => (
            <g key={x}>
              <rect x={x - 2} y="6" width="4" height="4" rx="1" fill="#166534" />
              <ellipse cx={x} cy="15" rx="4" ry="6" fill={BULBS[i]} />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="28" fill="url(#noel-lights)" />
    </svg>
  );
}

// Vị trí cố định (không ngẫu nhiên) để hiệu ứng thưa và đều: [trái %, cỡ px, thời gian s, trễ s]
const FALLING: [number, number, number, number][] = [
  [4, 14, 15, 0], [13, 10, 19, -7], [22, 16, 17, -12], [31, 10, 21, -3], [40, 13, 16, -9],
  [49, 10, 20, -15], [57, 15, 18, -5], [66, 10, 22, -11], [75, 14, 16, -2], [84, 11, 19, -14],
  [91, 15, 17, -8], [97, 10, 21, -17],
];

function Falling({ season }: { season: 'noel' | 'tet' }) {
  return (
    <div className="absolute inset-0 motion-reduce:hidden">
      {FALLING.map(([left, size, duration, delay], i) => (
        <div
          key={left}
          className="season-fall absolute inset-y-0"
          style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        >
          {season === 'noel' ? (
            <Snowflake size={size} className="text-sky-300" />
          ) : (
            <span
              className="block rounded-[100%_0_100%_0]"
              style={{ width: size, height: size * 0.8, background: i % 2 ? '#facc15' : '#f9a8d4' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Flower({ x, y, r, petal, core }: { x: number; y: number; r: number; petal: string; core: string; key?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cy={-r * 0.62} r={r * 0.52} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.28} fill={core} />
    </g>
  );
}

const FLOWERS: [number, number, number][] = [
  [28, 22, 13], [66, 34, 15], [104, 26, 11], [128, 52, 14], [170, 58, 11], [84, 66, 11], [50, 78, 13], [206, 76, 9],
];
const BUDS = [[148, 34], [190, 50], [222, 88], [104, 84], [36, 100]];

/** Cành hoa mọc từ góc trên bên trái; dùng scale âm để lật sang góc khác. */
function Branch({ petal, core, className }: { petal: string; core: string; className: string }) {
  return (
    <svg viewBox="0 0 240 120" className={`absolute ${className}`}>
      <g fill="none" stroke="#7c4a2d" strokeLinecap="round">
        <path d="M0 8 Q60 28 116 46 T228 86" strokeWidth="4" />
        <path d="M44 24 Q52 54 36 100" strokeWidth="2.5" />
        <path d="M72 32 Q92 50 104 84" strokeWidth="2" />
        <path d="M84 36 Q118 22 148 34" strokeWidth="2" />
      </g>
      {BUDS.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={petal} />
      ))}
      {FLOWERS.map(([x, y, r]) => (
        <Flower key={x} x={x} y={y} r={r} petal={petal} core={core} />
      ))}
    </svg>
  );
}

function Lantern({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 120" className={`absolute ${className}`}>
      <path d="M24 0 V30 M24 74 V84" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="15" y="28" width="18" height="5" rx="1.5" fill="#eab308" />
      <ellipse cx="24" cy="52" rx="22" ry="20" fill="#dc2626" />
      <path d="M24 32 V72 M24 32 Q6 52 24 72 M24 32 Q42 52 24 72" fill="none" stroke="#fca5a5" strokeOpacity=".7" />
      <rect x="15" y="71" width="18" height="5" rx="1.5" fill="#eab308" />
      <path d="M20 84 V108 M24 84 V114 M28 84 V108" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Trang trí theo mùa, chỉ nằm trong phần đầu trang và không chặn thao tác. */
export function HeroDecor() {
  const season = useSeason();
  if (season === 'default') return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[72px] overflow-hidden">
      <Falling season={season} />
      {season === 'tet' && (
        <>
          <Branch petal="#f9a8d4" core="#be185d" className="left-0 top-0 w-28 lg:w-44" />
          <Branch petal="#facc15" core="#b45309" className="bottom-0 right-0 hidden w-52 -scale-100 lg:block" />
          <Lantern className="right-3 top-0 w-8 lg:right-5 lg:w-11" />
          <Lantern className="right-20 top-0 hidden w-8 lg:block" />
        </>
      )}
    </div>
  );
}

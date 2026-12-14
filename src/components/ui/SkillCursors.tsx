import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  motionValue,
  useInView,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useLang } from '../../i18n/LanguageContext';

/**
 * "Canvas cộng tác" kiểu Figma: các con trỏ mang tên công nghệ bay lượn theo
 * đường cong, bấm – kéo thả logo kỹ năng, quét khung chọn nét đứt, để lại vệt sáng.
 * Toàn bộ chạy bằng motion value + 1 vòng requestAnimationFrame (không re-render React).
 */

export const icon = (p: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${p}.svg`;

export type TileDef = { name: string; src: string; invert?: boolean };

export const TILES: TileDef[] = [
  { name: 'HTML5', src: icon('html5/html5-original') },
  { name: 'CSS3', src: icon('css3/css3-original') },
  { name: 'JavaScript', src: icon('javascript/javascript-original') },
  { name: 'React', src: icon('react/react-original') },
  { name: 'Tailwind', src: icon('tailwindcss/tailwindcss-original') },
  { name: 'Laravel', src: icon('laravel/laravel-original') },
  { name: 'PHP', src: icon('php/php-original') },
  { name: 'MySQL', src: icon('mysql/mysql-original') },
  { name: 'Node.js', src: icon('nodejs/nodejs-original') },
  { name: 'TypeScript', src: icon('typescript/typescript-original') },
  { name: 'Vue.js', src: icon('vuejs/vuejs-original') },
  { name: 'Next.js', src: icon('nextjs/nextjs-original'), invert: true },
  { name: 'WordPress', src: icon('wordpress/wordpress-plain') },
  { name: 'Git', src: icon('git/git-original') },
  { name: 'Figma', src: icon('figma/figma-original') },
  { name: 'Nginx', src: icon('nginx/nginx-original') },
];

export type CursorDef = { name: string; color: string; ink: string };

export const CURSORS: CursorDef[] = [
  { name: 'HTML', color: '#fb923c', ink: '#1c0d02' },
  { name: 'React', color: '#22d3ee', ink: '#04212a' },
  { name: 'Laravel', color: '#a78bfa', ink: '#1a0f33' },
  { name: 'CSS', color: '#60a5fa', ink: '#06142b' },
  { name: 'JS', color: '#facc15', ink: '#241c02' },
  { name: 'Node', color: '#34d399', ink: '#032118' },
];

export const CHATS = ['Pixel-perfect ✨', 'Ship it 🚀', 'Responsive ✓', 'Clean code 💎', '60 FPS ⚡', 'SEO 100 🔍'];

type TileState = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  rotate: MotionValue<number>;
  glow: MotionValue<string>;
  z: MotionValue<number>;
  tx: number;
  ty: number;
  heldBy: number;
  claimedBy: number;
  followOf: number;
  sel: string;
};

type CursorState = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  press: MotionValue<number>;
  ripple: MotionValue<number>;
  label: MotionValue<string>;
  bl: MotionValue<number>;
  bt: MotionValue<number>;
  bw: MotionValue<number>;
  bh: MotionValue<number>;
  bo: MotionValue<number>;
  trail: { x: number; y: number }[];
};

const NO_GLOW = '0 0 0 0px rgba(0,0,0,0)';
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);

/** Đồng hồ riêng: chỉ chạy khi khung đang hiển thị, nên hoạt cảnh tự tạm dừng khi cuộn đi. */
export class Director {
  t = 0;
  tasks = new Set<{ start: number; dur: number; update: (p: number) => void; done: () => void }>();
  tick(dt: number) {
    this.t += dt;
    for (const task of this.tasks) {
      const p = Math.min(1, (this.t - task.start) / task.dur);
      task.update(p);
      if (p >= 1) {
        this.tasks.delete(task);
        task.done();
      }
    }
  }
  tween(dur: number, update: (p: number) => void) {
    return new Promise<void>((done) => this.tasks.add({ start: this.t, dur, update, done }));
  }
  wait(dur: number) {
    return this.tween(dur, () => {});
  }
}

const t = {
  vi: { file: 'skills.canvas', live: 'công nghệ đang cộng tác', hint: 'Di chuột vào để tham gia · bấm vào logo', you: 'Bạn' },
  en: { file: 'skills.canvas', live: 'technologies collaborating', hint: 'Hover to join · click a logo', you: 'You' },
};

export default function SkillCursors() {
  const { lang } = useLang();
  const text = t[lang];
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(boxRef, { margin: '-10% 0px' });
  const inViewRef = useRef(false);
  inViewRef.current = inView;

  const [compact] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640);
  const tileDefs = compact ? TILES.slice(0, 10) : TILES;
  const cursorDefs = compact ? CURSORS.slice(0, 3) : CURSORS;

  const tiles = useMemo<TileState[]>(() => {
    const cols = compact ? 4 : 6;
    const rows = Math.ceil(tileDefs.length / cols);
    return tileDefs.map((_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const x = 10 + (c + 0.5) * (80 / cols) + rand(-3, 3);
      const y = 16 + (r + 0.5) * (70 / rows) + rand(-4, 4);
      return {
        x: motionValue(x),
        y: motionValue(y),
        scale: motionValue(1),
        rotate: motionValue(rand(-6, 6)),
        glow: motionValue(NO_GLOW),
        z: motionValue(1),
        tx: x,
        ty: y,
        heldBy: -1,
        claimedBy: -1,
        followOf: -1,
        sel: '',
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact]);

  const cursors = useMemo<CursorState[]>(
    () =>
      cursorDefs.map((d) => ({
        x: motionValue(rand(10, 90)),
        y: motionValue(rand(15, 85)),
        press: motionValue(1),
        ripple: motionValue(1),
        label: motionValue(d.name),
        bl: motionValue(0),
        bt: motionValue(0),
        bw: motionValue(0),
        bh: motionValue(0),
        bo: motionValue(0),
        trail: [],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [compact],
  );

  // Con trỏ của người xem
  const ux = useMemo(() => motionValue(50), []);
  const uy = useMemo(() => motionValue(50), []);
  const uo = useMemo(() => motionValue(0), []);

  const sizeRef = useRef({ w: 800, h: 400 });

  // Đo kích thước khung + canvas vệt sáng
  useEffect(() => {
    const el = boxRef.current;
    const cv = canvasRef.current;
    if (!el || !cv) return;
    const ro = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      sizeRef.current = { w: width, h: height };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = width * dpr;
      cv.height = height * dpr;
      cv.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Bộ não hoạt cảnh
  useEffect(() => {
    if (reduced) return;
    let alive = true;
    const dir = new Director();
    const ctx = canvasRef.current?.getContext('2d') ?? null;

    tiles.forEach((tl) => {
      tl.heldBy = tl.claimedBy = tl.followOf = -1;
      tl.sel = '';
      tl.glow.set(NO_GLOW);
      tl.scale.set(1);
      tl.z.set(1);
    });

    const tileSize = () => (sizeRef.current.w < 640 ? 48 : 68);
    const pxX = (px: number) => (px / sizeRef.current.w) * 100;
    const pxY = (px: number) => (px / sizeRef.current.h) * 100;
    const GRAB = { x: 12, y: 14 }; // đầu con trỏ nằm lệch về góc dưới-phải của logo

    const distPx = (ax: number, ay: number, bx: number, by: number) =>
      Math.hypot(((ax - bx) * sizeRef.current.w) / 100, ((ay - by) * sizeRef.current.h) / 100);

    const findSpot = (self: TileState) => {
      let best = { x: rand(10, 90), y: rand(18, 84) };
      let bestScore = -1;
      for (let k = 0; k < 30; k++) {
        const x = rand(9, 91);
        const y = rand(17, 85);
        let minD = Infinity;
        for (const o of tiles) {
          if (o === self) continue;
          minD = Math.min(minD, distPx(x, y, o.tx, o.ty), distPx(x, y, o.x.get(), o.y.get()));
        }
        if (minD > bestScore) {
          bestScore = minD;
          best = { x, y };
        }
        if (minD > tileSize() * 1.6) break;
      }
      return best;
    };

    const moveTo = async (ci: number, x: number, y: number, speed = 1) => {
      const c = cursors[ci];
      const x0 = c.x.get();
      const y0 = c.y.get();
      const d = distPx(x0, y0, x, y);
      const dur = clamp(0.45 + d / 480, 0.5, 2) / speed;
      // điểm điều khiển lệch vuông góc → đường bay cong "lượn"
      const bend = rand(0.18, 0.5) * (Math.random() < 0.5 ? -1 : 1);
      const cx = clamp((x0 + x) / 2 - (y - y0) * bend, 2, 98);
      const cy = clamp((y0 + y) / 2 + (x - x0) * bend, 4, 96);
      await dir.tween(dur, (p) => {
        const e = easeInOut(p);
        const u = 1 - e;
        c.x.set(u * u * x0 + 2 * u * e * cx + e * e * x);
        c.y.set(u * u * y0 + 2 * u * e * cy + e * e * y);
      });
    };

    const click = async (ci: number) => {
      const c = cursors[ci];
      await dir.tween(0.1, (p) => c.press.set(1 - 0.2 * p));
      dir.tween(0.65, (p) => c.ripple.set(p));
      await dir.tween(0.16, (p) => c.press.set(0.8 + 0.2 * easeOutBack(p)));
    };

    const dragTile = async (ci: number) => {
      const free = tiles.filter((tl) => tl.heldBy === -1 && tl.claimedBy === -1);
      if (!free.length) return wander(ci);
      const tl = free[Math.floor(Math.random() * free.length)];
      tl.claimedBy = ci;
      const color = cursorDefs[ci].color;

      await moveTo(ci, tl.x.get() + pxX(GRAB.x), tl.y.get() + pxY(GRAB.y));
      if (!alive) return;
      await click(ci);
      tl.heldBy = ci;
      tl.followOf = ci;
      tl.z.set(20);
      tl.glow.set(`0 0 0 2px ${color}, 0 22px 45px -14px ${color}`);
      const r0 = tl.rotate.get();
      const r1 = rand(-14, 14);
      dir.tween(0.25, (p) => {
        tl.scale.set(1 + 0.14 * easeOutBack(p));
        tl.rotate.set(r0 + (r1 - r0) * p);
      });

      const spot = findSpot(tl);
      tl.tx = spot.x;
      tl.ty = spot.y;
      await moveTo(ci, spot.x + pxX(GRAB.x), spot.y + pxY(GRAB.y), 0.85);
      if (!alive) return;

      tl.followOf = -1;
      tl.tx = spot.x;
      tl.ty = spot.y;
      const s0 = tl.scale.get();
      const rr = tl.rotate.get();
      const rEnd = rand(-6, 6);
      await dir.tween(0.5, (p) => {
        const e = easeOutBack(p);
        tl.scale.set(s0 + (1 - s0) * e);
        tl.rotate.set(rr + (rEnd - rr) * e);
      });
      tl.glow.set(NO_GLOW);
      tl.z.set(1);
      tl.heldBy = -1;
      tl.claimedBy = -1;
    };

    const boxSelect = async (ci: number) => {
      const c = cursors[ci];
      const sx = rand(4, 55);
      const sy = rand(8, 50);
      await moveTo(ci, sx, sy);
      if (!alive) return;
      await dir.tween(0.1, (p) => c.press.set(1 - 0.15 * p));
      c.bl.set(sx);
      c.bt.set(sy);
      c.bw.set(0);
      c.bh.set(0);
      c.bo.set(1);
      const ex = clamp(sx + rand(22, 40), 0, 97);
      const ey = clamp(sy + rand(25, 42), 0, 95);
      await dir.tween(rand(0.9, 1.3), (p) => {
        const e = easeInOut(p);
        const x = sx + (ex - sx) * e;
        const y = sy + (ey - sy) * e + Math.sin(p * Math.PI) * 3;
        c.x.set(x);
        c.y.set(y);
        c.bw.set(Math.max(0, x - sx));
        c.bh.set(Math.max(0, y - sy));
      });
      await dir.tween(0.12, (p) => c.press.set(0.85 + 0.15 * p));
      await dir.wait(0.7);
      await dir.tween(0.35, (p) => c.bo.set(1 - p));
    };

    const wander = async (ci: number) => {
      await moveTo(ci, rand(6, 94), rand(10, 90));
      await dir.wait(rand(0.2, 0.7));
    };

    const chat = async (ci: number) => {
      const c = cursors[ci];
      c.label.set(CHATS[Math.floor(Math.random() * CHATS.length)]);
      await wander(ci);
      await dir.wait(rand(0.8, 1.4));
      c.label.set(cursorDefs[ci].name);
    };

    const run = async (ci: number) => {
      await dir.wait(0.3 + ci * 0.35);
      while (alive) {
        const r = Math.random();
        if (r < 0.55) await dragTile(ci);
        else if (r < 0.75) await boxSelect(ci);
        else if (r < 0.87) await chat(ci);
        else await wander(ci);
        await dir.wait(rand(0.15, 0.6));
      }
    };

    const step = (dt: number) => {
      const k = 1 - Math.exp(-dt * 13);
      // logo bám theo con trỏ với độ trễ mềm
      for (const tl of tiles) {
        if (tl.followOf >= 0) {
          const c = cursors[tl.followOf];
          tl.tx = c.x.get() - pxX(GRAB.x);
          tl.ty = c.y.get() - pxY(GRAB.y);
        }
        const x = tl.x.get();
        const y = tl.y.get();
        if (Math.abs(tl.tx - x) > 0.01) tl.x.set(x + (tl.tx - x) * k);
        if (Math.abs(tl.ty - y) > 0.01) tl.y.set(y + (tl.ty - y) * k);
      }
      // logo nằm trong khung chọn → viền màu con trỏ
      for (const tl of tiles) {
        if (tl.heldBy >= 0) continue;
        let sel = '';
        cursors.forEach((c, ci) => {
          if (c.bo.get() <= 0.05) return;
          const x = tl.x.get();
          const y = tl.y.get();
          if (x >= c.bl.get() && x <= c.bl.get() + c.bw.get() && y >= c.bt.get() && y <= c.bt.get() + c.bh.get())
            sel = cursorDefs[ci].color;
        });
        if (sel !== tl.sel) {
          tl.sel = sel;
          tl.glow.set(sel ? `0 0 0 1.5px ${sel}, 0 0 26px -6px ${sel}` : NO_GLOW);
        }
      }
      // vệt sáng
      if (ctx) {
        const { w, h } = sizeRef.current;
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        cursors.forEach((c, ci) => {
          const px = (c.x.get() / 100) * w;
          const py = (c.y.get() / 100) * h;
          const last = c.trail[c.trail.length - 1];
          if (!last || Math.hypot(last.x - px, last.y - py) > 1.5) c.trail.push({ x: px, y: py });
          else c.trail.shift();
          if (c.trail.length > 26) c.trail.shift();
          const color = cursorDefs[ci].color;
          for (let i = 1; i < c.trail.length; i++) {
            const a = i / c.trail.length;
            ctx.strokeStyle = color;
            ctx.globalAlpha = a * 0.55;
            ctx.lineWidth = 0.5 + a * 3;
            ctx.beginPath();
            ctx.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
            ctx.lineTo(c.trail[i].x, c.trail[i].y);
            ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;
      }
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (inViewRef.current && !document.hidden) {
        dir.tick(dt);
        step(dt);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cursors.forEach((_, ci) => run(ci));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [reduced, tiles, cursors, cursorDefs]);

  const onMove = (e: { pointerType: string; clientX: number; clientY: number; currentTarget: HTMLDivElement }) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ux.set(((e.clientX - r.left) / r.width) * 100);
    uy.set(((e.clientY - r.top) / r.height) * 100);
    uo.set(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70 shadow-[0_40px_120px_-40px_rgba(56,189,248,0.35)] backdrop-blur"
    >
      {/* Thanh tiêu đề kiểu ứng dụng thiết kế */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 sm:px-5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-xs text-slate-400">{text.file}</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-slate-500 md:inline">{text.hint}</span>
          <div className="flex -space-x-2">
            {cursorDefs.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="grid h-6 w-6 place-items-center rounded-full border-2 border-ink-900 font-mono text-[9px] font-bold"
                style={{ background: c.color, color: c.ink }}
              >
                {c.name[0]}
              </span>
            ))}
          </div>
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-emerald-300 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {cursorDefs.length} {text.live}
          </span>
        </div>
      </div>

      {/* Mặt canvas */}
      <div
        ref={boxRef}
        onPointerMove={onMove}
        onPointerLeave={() => uo.set(0)}
        className="relative h-[340px] select-none overflow-hidden bg-[radial-gradient(rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:22px_22px] sm:h-[420px] [@media(pointer:fine)]:cursor-none"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(3,5,12,0.85))]" />
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {tiles.map((tl, i) => (
          <Tile key={tileDefs[i].name} state={tl} def={tileDefs[i]} />
        ))}

        {cursors.map((c, i) => (
          <SelectionBox key={`box-${i}`} state={c} color={cursorDefs[i].color} />
        ))}

        {cursors.map((c, i) => (
          <BotCursor key={cursorDefs[i].name} state={c} def={cursorDefs[i]} />
        ))}

        <UserCursor x={ux} y={uy} o={uo} label={text.you} />
      </div>
    </motion.div>
  );
}

const pct = (v: number) => `${v}%`;
// dự án không cài @types/react nên khai báo key thủ công cho props
type Keyed = { key?: string };

function Tile({ state, def }: { state: TileState; def: TileDef } & Keyed) {
  const left = useTransform(state.x, pct);
  const top = useTransform(state.y, pct);
  const [broken, setBroken] = useState(false);
  const [spin, setSpin] = useState(0);

  return (
    <motion.div
      style={{ left, top, scale: state.scale, rotate: state.rotate, boxShadow: state.glow, zIndex: state.z }}
      onPointerDown={() => setSpin((s) => s + 360)}
      className="group absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-2xl sm:h-[68px] sm:w-[68px]"
    >
      <motion.div
        animate={{ rotate: spin }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        className="grid h-full w-full place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
      >
        {broken ? (
          <span className="font-mono text-xs font-bold text-slate-200">{def.name.slice(0, 3)}</span>
        ) : (
          <img
            src={def.src}
            alt={def.name}
            draggable={false}
            loading="lazy"
            onError={() => setBroken(true)}
            className={`h-7 w-7 sm:h-10 sm:w-10 ${def.invert ? 'invert' : ''}`}
          />
        )}
      </motion.div>
      <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-200 opacity-0 transition-opacity group-hover:opacity-100">
        {def.name}
      </span>
    </motion.div>
  );
}

function SelectionBox({ state, color }: { state: CursorState; color: string } & Keyed) {
  const left = useTransform(state.bl, pct);
  const top = useTransform(state.bt, pct);
  const width = useTransform(state.bw, pct);
  const height = useTransform(state.bh, pct);
  return (
    <motion.div
      style={{ left, top, width, height, opacity: state.bo, borderColor: color, background: `${color}14` }}
      className="pointer-events-none absolute z-[25] rounded-[3px] border-[1.5px] border-dashed"
    >
      {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((p) => (
        <span key={p} className={`absolute h-2 w-2 border bg-ink-950 ${p}`} style={{ borderColor: color }} />
      ))}
    </motion.div>
  );
}

export function Arrow({ color }: { color: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" className="-ml-[5px] -mt-[3px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
      <path
        d="M5.5 3.2v16.1c0 .4.5.6.8.3l3.9-3.9 2.6 5.8c.1.3.5.4.8.3l2.1-.9c.3-.1.4-.5.3-.8l-2.6-5.7h5.4c.4 0 .6-.5.3-.8L6.3 2.9c-.3-.3-.8-.1-.8.3z"
        fill={color}
        stroke="white"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BotCursor({ state, def }: { state: CursorState; def: CursorDef } & Keyed) {
  const left = useTransform(state.x, pct);
  const top = useTransform(state.y, pct);
  const rScale = useTransform(state.ripple, (p) => 0.2 + p * 2.4);
  const rOpacity = useTransform(state.ripple, (p) => (p >= 1 ? 0 : 1 - p));
  return (
    <motion.div style={{ left, top }} className="pointer-events-none absolute z-30">
      <motion.div style={{ scale: state.press }} className="relative origin-top-left">
        <motion.span
          style={{ scale: rScale, opacity: rOpacity, borderColor: def.color }}
          className="absolute -left-4 -top-4 h-8 w-8 rounded-full border-2"
        />
        <Arrow color={def.color} />
        <motion.span
          className="absolute left-4 top-[22px] whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold shadow-[0_6px_20px_-6px_rgba(0,0,0,0.7)]"
          style={{ background: def.color, color: def.ink, boxShadow: `0 0 18px -4px ${def.color}` }}
        >
          {state.label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

function UserCursor({ x, y, o, label }: { x: MotionValue<number>; y: MotionValue<number>; o: MotionValue<number>; label: string }) {
  const left = useTransform(x, pct);
  const top = useTransform(y, pct);
  return (
    <motion.div style={{ left, top, opacity: o }} className="pointer-events-none absolute z-40">
      <Arrow color="#f472b6" />
      <span className="absolute left-4 top-[22px] whitespace-nowrap rounded-full bg-pink-400 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#2a0616] shadow-[0_0_18px_-4px_#f472b6]">
        {label}
      </span>
    </motion.div>
  );
}

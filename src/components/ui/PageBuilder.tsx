import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, motionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { Arrow, CHATS, CURSORS, Director, clamp, easeInOut, easeOutBack, rand, type CursorDef } from './SkillCursors';

/**
 * Hiệu ứng "trang đang được xây": mỗi khối nội dung lúc đầu chỉ là khung nét đứt mờ.
 * Các con trỏ (HTML, React, Laravel, CSS…) bay tới, kéo khung chọn từ góc trên-trái
 * xuống góc dưới-phải — khung kéo tới đâu, nội dung hiện ra tới đó (clip-path).
 * Chạy từ Hero khi vừa vào trang và tiếp tục với từng phần khi cuộn xuống.
 *
 * - Không chặn chuột (pointer-events: none).
 * - Khối nào đã cuộn qua hoặc chờ quá lâu sẽ tự hiện, không bao giờ để trang trống.
 * - Người dùng bật "giảm chuyển động" → không ẩn gì, không chạy gì.
 */

type Keyed = { key?: string };

type Bot = {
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
  dim: MotionValue<string>;
  trail: { x: number; y: number }[];
};

type Job = { el: HTMLElement; parent: Job | null; fixed: boolean; state: 'pending' | 'building' | 'done'; seenAt: number | null };

const HIDDEN = 'inset(0 100% 100% 0)';
const PAD = 8;
const AUTO_REVEAL_AFTER = 2.4; // giây: khối trong màn hình chờ quá lâu thì tự hiện

const visible = (el: Element): el is HTMLElement => {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  return r.width >= 8 && r.height >= 8;
};

/** Chi tiết nhỏ bên trong một khối (nút, link, ảnh, tiêu đề) — được "lắp" sau khi khối đã xây xong. */
const DETAIL = 'a, button, img, h1, h2, h3, h4';
const MAX_DETAILS = 8;

function collectDetails(block: HTMLElement): HTMLElement[] {
  const br = block.getBoundingClientRect();
  const area = br.width * br.height;
  const picked: HTMLElement[] = [];
  for (const el of Array.from(block.querySelectorAll(DETAIL))) {
    if (picked.length >= MAX_DETAILS) break;
    if (!visible(el) || el === block) continue;
    const r = el.getBoundingClientRect();
    if (r.width * r.height > area * 0.4) continue;
    if (picked.some((p) => p.contains(el) || el.contains(p))) continue;
    picked.push(el);
  }
  return picked;
}

/**
 * Danh sách việc cần "xây", theo thứ tự từ trên xuống:
 * menu → từng section (khối lớn rồi đến chi tiết bên trong) → footer → nút liên hệ nổi.
 * Thêm `data-build-group` vào một phần tử để mỗi con của nó thành một khối riêng.
 */
function collectBlocks(): { el: HTMLElement; parent: HTMLElement | null }[] {
  const blocks: HTMLElement[] = [];
  const visit = (el: Element, depth: number) => {
    if (!visible(el)) return;
    const r = el.getBoundingClientRect();
    const kids = Array.from(el.children).filter(visible);
    if (depth < 2 && kids.length >= 2 && r.height > 280) kids.forEach((k) => visit(k, depth + 1));
    else blocks.push(el);
  };

  // Thanh menu: logo, từng mục menu, nút ngôn ngữ, nút tư vấn
  const bar = document.querySelector('body header [class*="max-w-"] > div');
  if (bar)
    Array.from(bar.children).forEach((k) => {
      const kids = Array.from(k.children).filter(visible);
      if (k.tagName === 'NAV' || (kids.length >= 2 && !(k instanceof HTMLAnchorElement))) kids.forEach((c) => blocks.push(c));
      else if (visible(k)) blocks.push(k);
    });

  document.querySelectorAll<HTMLElement>('main > section, body footer').forEach((sec) => {
    const box = sec.querySelector<HTMLElement>(':scope > [class*="max-w-"]');
    if (box) Array.from(box.children).forEach((k) => visit(k, 0));
    else if (visible(sec)) blocks.push(sec);
  });

  document.querySelectorAll('[data-build-group]').forEach((g) => Array.from(g.children).filter(visible).forEach((c) => blocks.push(c)));

  const out: { el: HTMLElement; parent: HTMLElement | null }[] = [];
  for (const b of blocks) {
    out.push({ el: b, parent: null });
    // menu & nút nổi đã đủ nhỏ, không tách thêm
    if (b.closest('header') || b.closest('[data-build-group]')) continue;
    for (const d of collectDetails(b)) out.push({ el: d, parent: b });
  }
  return out;
}

export default function PageBuilder() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [compact] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const botDefs: CursorDef[] = compact ? [CURSORS[1], CURSORS[2]] : CURSORS.slice(0, 5);

  const bots = useMemo<Bot[]>(
    () =>
      botDefs.map((d, i) => ({
        x: motionValue(i % 2 ? (typeof window !== 'undefined' ? window.innerWidth + 60 : 2000) : -60),
        y: motionValue(rand(120, 500)),
        press: motionValue(1),
        ripple: motionValue(1),
        label: motionValue(d.name),
        bl: motionValue(0),
        bt: motionValue(0),
        bw: motionValue(0),
        bh: motionValue(0),
        bo: motionValue(0),
        dim: motionValue(''),
        trail: [],
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [compact],
  );

  useLayoutEffect(() => {
    if (reduced) return;
    const cv = canvasRef.current;
    const ctx = cv?.getContext('2d') ?? null;
    const size = { w: window.innerWidth, h: window.innerHeight };
    const resize = () => {
      size.w = window.innerWidth;
      size.h = window.innerHeight;
      if (!cv) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = size.w * dpr;
      cv.height = size.h * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Ẩn mọi khối trước khi trình duyệt vẽ khung hình đầu tiên
    const jobs: Job[] = [];
    const byEl = new Map<HTMLElement, Job>();
    for (const { el, parent } of collectBlocks()) {
      el.style.clipPath = HIDDEN;
      const job: Job = {
        el,
        parent: parent ? byEl.get(parent) ?? null : null,
        fixed: !!el.closest('header, [data-build-group]'),
        state: 'pending', seenAt: null };
      byEl.set(el, job);
      jobs.push(job);
    }
    // chỉ xây chi tiết khi khối chứa nó đã xây xong
    const ready = (j: Job) => !j.parent || j.parent.state === 'done';

    let alive = true;
    const dir = new Director();

    const reveal = (job: Job) => {
      job.state = 'done';
      job.el.style.clipPath = '';
    };

    const inView = (r: DOMRect) => r.top < size.h - 40 && r.bottom > 10;

    const nextJob = () =>
      jobs.find((j) => j.state === 'pending' && ready(j) && j.el.isConnected && inView(j.el.getBoundingClientRect()));

    /** Bay theo đường cong tới một điểm có thể di chuyển (bám theo phần tử khi trang đang cuộn). */
    const flyTo = async (bi: number, target: () => [number, number], speed = 1) => {
      const b = bots[bi];
      const x0 = b.x.get();
      const y0 = b.y.get();
      const [tx0, ty0] = target();
      const d = Math.hypot(tx0 - x0, ty0 - y0);
      const dur = clamp(0.4 + d / 900, 0.45, 1.6) / speed;
      const bend = rand(0.15, 0.45) * (Math.random() < 0.5 ? -1 : 1);
      await dir.tween(dur, (p) => {
        const [x, y] = target();
        const cx = (x0 + x) / 2 - (y - y0) * bend;
        const cy = (y0 + y) / 2 + (x - x0) * bend;
        const e = easeInOut(p);
        const u = 1 - e;
        b.x.set(u * u * x0 + 2 * u * e * cx + e * e * x);
        b.y.set(u * u * y0 + 2 * u * e * cy + e * e * y);
      });
    };

    const click = async (bi: number) => {
      const b = bots[bi];
      await dir.tween(0.09, (p) => b.press.set(1 - 0.2 * p));
      dir.tween(0.6, (p) => b.ripple.set(p));
      await dir.tween(0.14, (p) => b.press.set(0.8 + 0.2 * easeOutBack(p)));
    };

    const build = async (bi: number, job: Job) => {
      job.state = 'building';
      const b = bots[bi];
      const el = job.el;
      await flyTo(bi, () => {
        const r = el.getBoundingClientRect();
        return [r.left - PAD, r.top - PAD];
      });
      if (!alive) return;
      if (!el.isConnected) return reveal(job);
      await dir.tween(0.08, (p) => b.press.set(1 - 0.15 * p));
      b.bo.set(1);
      const r0 = el.getBoundingClientRect();
      const dur = clamp(0.25 + (r0.width + r0.height) / 2200, job.parent ? 0.3 : 0.5, 1.2);
      await dir.tween(dur, (p) => {
        const r = el.getBoundingClientRect();
        const e = easeInOut(p);
        const sx = r.left - PAD;
        const sy = r.top - PAD;
        const w = (r.width + PAD * 2) * e;
        const h = (r.height + PAD * 2) * e;
        b.x.set(sx + w);
        b.y.set(sy + h);
        b.bl.set(sx);
        b.bt.set(sy);
        b.bw.set(w);
        b.bh.set(h);
        b.dim.set(`${Math.round(r.width * e)} × ${Math.round(r.height * e)}`);
        const cut = (1 - e) * 100;
        el.style.clipPath = `inset(0 ${cut}% ${cut}% 0)`;
      });
      reveal(job);
      await dir.tween(0.12, (p) => b.press.set(0.85 + 0.15 * p));
      // giữ khung một chút (bám theo phần tử khi cuộn) rồi mờ dần
      await dir.tween(0.55, (p) => {
        const r = el.getBoundingClientRect();
        b.bl.set(r.left - PAD);
        b.bt.set(r.top - PAD);
        b.bw.set(r.width + PAD * 2);
        b.bh.set(r.height + PAD * 2);
        b.bo.set(p < 0.45 ? 1 : 1 - (p - 0.45) / 0.55);
      });
      b.bo.set(0);
    };

    const idle = async (bi: number) => {
      const b = bots[bi];
      const r = Math.random();
      if (r < 0.25) b.label.set(CHATS[Math.floor(Math.random() * CHATS.length)]);
      // chọn điểm đến MỘT lần (nếu random trong hàm target, mỗi khung hình sẽ ra điểm mới → con trỏ giật loạn)
      const dest: [number, number] = [rand(40, size.w - 120), rand(100, size.h - 60)];
      await flyTo(bi, () => dest, 0.7);
      if (r < 0.25) {
        await dir.wait(1.2);
        b.label.set(botDefs[bi].name);
      } else if (r < 0.45) {
        await click(bi);
      }
      // trang đã xây xong thì rảnh rỗi hơn, đỡ làm phiền khi đọc
      await dir.wait(jobs.some((j) => j.state === 'pending') ? rand(0.2, 0.5) : rand(1.2, 3));
    };

    const run = async (bi: number) => {
      await dir.wait(0.15 + bi * 0.18);
      while (alive) {
        const job = nextJob();
        if (job) await build(bi, job);
        else await idle(bi);
      }
    };

    const step = () => {
      // khối đã cuộn qua → hiện luôn; khối chờ quá lâu → tự hiện nhanh
      for (const j of jobs) {
        if (j.state !== 'pending') continue;
        if (!j.el.isConnected) {
          j.state = 'done';
          continue;
        }
        const r = j.el.getBoundingClientRect();
        // phần tử cố định (menu, nút nổi) đang trượt vào lúc đầu → không tính là "đã cuộn qua"
        if ((!j.fixed && r.bottom < 0) || r.height === 0) {
          reveal(j);
          continue;
        }
        if (!inView(r) || !ready(j)) continue;
        j.seenAt ??= dir.t;
        if (dir.t - j.seenAt > (j.parent ? AUTO_REVEAL_AFTER * 0.7 : AUTO_REVEAL_AFTER)) {
          j.state = 'building';
          dir.tween(0.6, (p) => {
            const cut = (1 - easeInOut(p)) * 100;
            j.el.style.clipPath = `inset(0 ${cut}% ${cut}% 0)`;
          }).then(() => reveal(j));
        }
      }

      if (!ctx) return;
      ctx.clearRect(0, 0, size.w, size.h);

      // khung "bản vẽ" mờ cho các khối chưa xây
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      for (const j of jobs) {
        if (j.state !== 'pending') continue;
        const r = j.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > size.h) continue;
        ctx.strokeStyle = 'rgba(148,163,184,0.22)';
        ctx.fillStyle = 'rgba(148,163,184,0.025)';
        ctx.fillRect(r.left, r.top, r.width, r.height);
        ctx.strokeRect(r.left + 0.5, r.top + 0.5, r.width - 1, r.height - 1);
        ctx.fillStyle = 'rgba(148,163,184,0.45)';
        ctx.fillText(`<${j.el.tagName.toLowerCase()}>`, r.left + 6, r.top + 14);
      }
      ctx.setLineDash([]);

      // vệt sáng sau con trỏ
      ctx.lineCap = 'round';
      bots.forEach((b, bi) => {
        const px = b.x.get();
        const py = b.y.get();
        const last = b.trail[b.trail.length - 1];
        const jump = last ? Math.hypot(last.x - px, last.y - py) : 0;
        if (jump > 140) b.trail = [{ x: px, y: py }];
        else if (!last || jump > 1.5) b.trail.push({ x: px, y: py });
        else b.trail.shift();
        if (b.trail.length > 28) b.trail.shift();
        ctx.strokeStyle = botDefs[bi].color;
        for (let i = 1; i < b.trail.length; i++) {
          const a = i / b.trail.length;
          ctx.globalAlpha = a * 0.5;
          ctx.lineWidth = 0.5 + a * 3;
          ctx.beginPath();
          ctx.moveTo(b.trail[i - 1].x, b.trail[i - 1].y);
          ctx.lineTo(b.trail[i].x, b.trail[i].y);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) {
        dir.tick(dt);
        step();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    bots.forEach((_, bi) => run(bi));

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      jobs.forEach((j) => (j.el.style.clipPath = ''));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, bots]);

  if (reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {bots.map((b, i) => (
        <Box key={`box-${i}`} state={b} def={botDefs[i]} />
      ))}
      {bots.map((b, i) => (
        <BotView key={botDefs[i].name} state={b} def={botDefs[i]} />
      ))}
    </div>
  );
}

function Box({ state, def }: { state: Bot; def: CursorDef } & Keyed) {
  return (
    <motion.div
      style={{
        x: state.bl,
        y: state.bt,
        width: state.bw,
        height: state.bh,
        opacity: state.bo,
        borderColor: def.color,
        background: `${def.color}0d`,
      }}
      className="absolute left-0 top-0 rounded-[3px] border-[1.5px] border-dashed"
    >
      {['-left-1 -top-1', '-right-1 -top-1', '-left-1 -bottom-1', '-right-1 -bottom-1'].map((p) => (
        <span key={p} className={`absolute h-2 w-2 border bg-ink-950 ${p}`} style={{ borderColor: def.color }} />
      ))}
      <motion.span
        className="absolute -top-6 left-0 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold"
        style={{ background: def.color, color: def.ink }}
      >
        {state.dim}
      </motion.span>
    </motion.div>
  );
}

function BotView({ state, def }: { state: Bot; def: CursorDef } & Keyed) {
  const rScale = useTransform(state.ripple, (p) => 0.2 + p * 2.6);
  const rOpacity = useTransform(state.ripple, (p) => (p >= 1 ? 0 : 1 - p));
  return (
    <motion.div style={{ x: state.x, y: state.y }} className="absolute left-0 top-0">
      <motion.div style={{ scale: state.press }} className="relative origin-top-left">
        <motion.span
          style={{ scale: rScale, opacity: rOpacity, borderColor: def.color }}
          className="absolute -left-4 -top-4 h-8 w-8 rounded-full border-2"
        />
        <Arrow color={def.color} />
        <motion.span
          className="absolute left-4 top-[22px] whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
          style={{ background: def.color, color: def.ink, boxShadow: `0 0 18px -4px ${def.color}` }}
        >
          {state.label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

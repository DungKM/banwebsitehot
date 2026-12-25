// AI-generated
/** Bảng màu pastel dùng xen kẽ cho biểu tượng. Màu xanh dương vẫn là màu chính cho nút và liên kết. */
export const TONES = [
  { soft: 'bg-blue-100 text-blue-600', dot: 'bg-blue-400' },
  { soft: 'bg-orange-100 text-orange-600', dot: 'bg-orange-400' },
  { soft: 'bg-emerald-100 text-emerald-600', dot: 'bg-emerald-400' },
  { soft: 'bg-violet-100 text-violet-600', dot: 'bg-violet-400' },
  { soft: 'bg-rose-100 text-rose-600', dot: 'bg-rose-400' },
  { soft: 'bg-amber-100 text-amber-700', dot: 'bg-amber-400' },
];

export const tone = (i: number) => TONES[i % TONES.length];

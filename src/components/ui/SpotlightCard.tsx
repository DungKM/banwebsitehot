import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

/** Thẻ nền trắng, viền mảnh, bóng nhẹ khi rê chuột. */
export default function SpotlightCard({ children, className = '' }: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}

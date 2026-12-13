import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: 'center' | 'left';
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function SectionHeading({ eyebrow, title, desc, align = 'center' }: Props) {
  const center = align === 'center';
  return (
    <div className={`max-w-3xl mb-14 md:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
        className="mb-5 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
        {eyebrow}
        {center && <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400" />}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.05, ease }}
        className="mb-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="text-lg leading-relaxed text-slate-400"
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}

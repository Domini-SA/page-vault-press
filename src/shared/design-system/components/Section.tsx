import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

// 07: 1440 margem 40 · 1024 e 768 margem 32 · 390 margem 20.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 2xl:px-10';

/** Fio horizontal de entrada de seção (07): se desenha da esquerda em 240 ms, uma vez. */
export function Rule({ className }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      className={cn('block h-px origin-left bg-line', className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: duration.base, ease: easing.standard }}
    />
  );
}

export function Section({
  id,
  className,
  labelledBy,
  children,
  inner,
  rule = true,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
  rule?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative', className)}>
      {rule && <Rule className="absolute inset-x-0 top-0" />}
      <div className={cn(container, 'py-16 md:py-24', inner)}>{children}</div>
    </section>
  );
}

/** Rótulo de seção (Label/Mono). `accent` = ultravioleta-texto (#7D00B3), legível no verde. */
export function Eyebrow({
  children,
  accent = false,
  className,
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return <p className={cn('label', accent && 'text-accent-text', className)}>{children}</p>;
}

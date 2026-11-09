import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';

import { axisPct } from '@/shared/editions';
import { barVariants, duration, easing, HERO_DELAY, STAGGER } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Barra de vigência (07, assinatura): do ano da primeira impressão ao ano em que a obra ficou livre, sobre o eixo
 * 1800–2000. Cresce da esquerda (600 ms, 60 ms entre barras) e o ano final conta em mono (900 ms). O texto
 * equivalente fica no DOM desde o início (sr-only); o número animado é só visual.
 */
export type BarSpan = { from: number; to: number };

/** Ano que conta do início ao fim quando entra na tela. Com "reduzir movimento", já mostra o fim. */
export function CountYear({ from, to, delay = 0 }: { from: number; to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const value = useMotionValue(reduce ? to : from);
  const shown = useTransform(value, (v) => Math.round(v));
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(value, to, { duration: duration.count, ease: easing.out, delay });
    return () => c.stop();
  }, [inView, reduce, to, value, delay]);
  return (
    <motion.span ref={ref} aria-hidden className="tabular-nums">
      {shown}
    </motion.span>
  );
}

/** Uma barra posicionada no eixo. `compact` = rótulo único "1813–1855" (mobile, 06). */
export function VigenciaBar({
  span,
  index = 0,
  compact = false,
  active = false,
  className,
}: {
  span: BarSpan;
  index?: number;
  compact?: boolean;
  active?: boolean;
  className?: string;
}) {
  const left = axisPct(span.from);
  const width = axisPct(span.to) - left;
  const delay = HERO_DELAY + index * STAGGER;
  return (
    <span aria-hidden className={cn('relative block h-8', className)}>
      <motion.span
        className={cn(
          'absolute inset-y-0 flex origin-left items-center justify-between gap-3 px-2.5 font-mono text-label font-medium text-ink-inverse transition-colors duration-(--motion-duration-fast)',
          compact && 'min-w-max justify-center',
          active ? 'bg-primary-pressed' : 'bg-accent group-hover:bg-primary-pressed',
        )}
        style={{ left: `${left}%`, width: `${width}%` }}
        variants={barVariants}
        custom={index}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true }}
      >
        {compact ? (
          <span>
            {span.from}–<CountYear from={span.from} to={span.to} delay={delay} />
          </span>
        ) : (
          <>
            <span>{span.from}</span>
            <CountYear from={span.from} to={span.to} delay={delay} />
          </>
        )}
      </motion.span>
    </span>
  );
}

/** Eixo com os anos de 50 em 50 (06). */
export function BarAxis({ ticks, className }: { ticks: number[]; className?: string }) {
  return (
    <div aria-hidden className={cn('relative h-8 border-t border-line', className)}>
      {ticks.map((t) => {
        const pct = axisPct(t);
        return (
          <span
            key={t}
            className="absolute top-0 flex flex-col items-center font-mono text-label"
            style={{ left: `${pct}%`, transform: `translateX(${pct === 0 ? '0' : pct === 100 ? '-100%' : '-50%'})` }}
          >
            <span className={cn('block h-1.5 w-px bg-line', pct === 0 && 'self-start', pct === 100 && 'self-end')} />
            <span className="mt-1.5">{t}</span>
          </span>
        );
      })}
    </div>
  );
}

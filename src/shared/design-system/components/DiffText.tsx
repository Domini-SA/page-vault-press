import { useInView } from 'motion/react';
import { useRef, type ReactNode } from 'react';

import { compare, type CompareToken } from '@/shared/content';

import { cn } from '../cn';

/*
 * Marcação de diferença (07, assinatura): o que a edição corrigiu ou anotou, no próprio texto. Leitura antiga
 * riscada, leitura nova em ultravioleta com texto branco (4,79:1) e etiqueta em ultravioleta-texto (#7D00B3, nunca
 * o ultravioleta puro em texto pequeno). Leitor de tela ouve "scan read tlie, corrected to the, OCR error".
 * Motion: ao entrar na tela, cada marcação acende em sequência (160 ms, 120 ms entre elas). Com "reduzir
 * movimento", todas já marcadas (o CSS global zera as transições).
 */
const STEP_MS = 160 + 120;

export function DiffText({ paragraphs, className }: { paragraphs: CompareToken[][]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, margin: '0px 0px -20% 0px' });
  let mark = 0;

  const render = (t: CompareToken, key: number): ReactNode => {
    if (typeof t === 'string') return t;
    const delay = { transitionDelay: `${mark++ * STEP_MS}ms` };
    const on = 'transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-standard)';
    if ('noted' in t) {
      return (
        <span key={key} className="whitespace-nowrap">
          <span className={cn('border-b-2 pb-0.5', on, lit ? 'border-accent' : 'border-transparent')} style={delay}>
            {t.noted}
          </span>
          <span className="sr-only">
            {' '}
            ({compare.srNote} {t.note})
          </span>
          <span
            aria-hidden
            className={cn(
              'ml-1.5 px-1.5 py-0.5 align-[0.2em] font-mono text-label',
              on,
              lit ? 'bg-accent text-ink-inverse' : 'bg-transparent text-accent-text',
            )}
            style={delay}
          >
            {t.note}
          </span>
        </span>
      );
    }
    return (
      <span key={key} className="whitespace-nowrap">
        {t.old && (
          <>
            <span className="sr-only">{compare.srOld} </span>
            <del className="text-ink-soft decoration-ink-soft">{t.old}</del>{' '}
            <span className="sr-only">{compare.srNew} </span>
          </>
        )}
        <ins
          className={cn(
            'px-1.5 py-0.5 no-underline',
            on,
            lit ? 'bg-accent text-ink-inverse' : 'bg-transparent text-ink',
          )}
          style={delay}
        >
          {t.new}
        </ins>
        <span className="sr-only"> ({compare.srTag(t.tag)})</span>
        <span aria-hidden className="ml-1.5 align-[0.35em] font-mono text-label font-medium text-accent-text">
          {t.tag}
        </span>
      </span>
    );
  };

  return (
    <div ref={ref} className={className}>
      {paragraphs.map((p, i) => (
        <p
          key={i}
          className={cn('font-display text-compare font-normal', i > 0 && 'mt-1', i === 2 && 'mt-6 leading-[2]')}
        >
          {p.map(render)}
        </p>
      ))}
    </div>
  );
}

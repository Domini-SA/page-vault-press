import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { PlusIcon } from './Icons';

/*
 * FAQ item (07): pergunta em Host Grotesk Medium, linha inteira clicável (≥ 56 px), aberto mostra a resposta, o
 * sinal de menos e o fundo verde-claro. Abre em 240 ms; com reduced motion, sem transição.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className={cn('border-b border-line transition-colors', open && 'bg-surface-alt')}>
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 px-4 py-4 text-left text-body-l font-medium transition-colors duration-(--motion-duration-fast) hover:bg-surface-alt"
        >
          {q}
          <PlusIcon open={open} className="size-5" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="px-4 pb-5 text-body-m text-ink-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ (06): um item aberto por vez, o primeiro já aberto. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

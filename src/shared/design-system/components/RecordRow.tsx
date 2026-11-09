import type { ReactNode } from 'react';

import { cn } from '../cn';

/*
 * Linha de registro (07): chave em mono, valor em Host Grotesk Medium 18, nota em corpo suave. Fio de 1 px no topo.
 * `stacked` = chave acima do valor (variante empilhada do mobile e das colunas estreitas). Usar dentro de <dl>.
 */
export function RecordRow({
  k,
  value,
  note,
  stacked = false,
  className,
  keyClass,
}: {
  k: string;
  value: ReactNode;
  note?: ReactNode;
  stacked?: boolean;
  className?: string;
  keyClass?: string;
}) {
  return (
    <div
      className={cn(
        'border-t border-line py-4',
        stacked ? 'flex flex-col gap-1.5' : 'grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-4',
        className,
      )}
    >
      <dt className={cn('pt-1 label', keyClass)}>{k}</dt>
      <dd>
        <span className="block text-record font-medium">{value}</span>
        {note && <span className="mt-1 block text-body-s text-ink-soft">{note}</span>}
      </dd>
    </div>
  );
}

/** Código de barras da ficha (07): só textura, decorativo. Faixas fixas para não mudar a cada render. */
const STRIPES = [3, 1, 4, 2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 1, 3, 2, 2, 1, 4, 1, 3, 1, 2, 2, 1, 3];

export function Barcode({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('flex flex-col justify-between', className)}>
      {STRIPES.map((h, i) => (
        <span key={i} className="block w-full bg-ink" style={{ height: `${h}px` }} />
      ))}
    </span>
  );
}

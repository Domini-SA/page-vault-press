import { cn } from '../cn';

/*
 * Price tag (07): preço como linha de registro, chave em mono e valor em Piazzolla. Large na seção de preço;
 * Compact (valor em mono + "one-time") no checkout.
 */
export function PriceTag({
  label,
  price,
  body,
  className,
}: {
  label: string;
  price: string;
  body: string;
  className?: string;
}) {
  return (
    <div className={cn('border border-line bg-surface px-6 py-7 md:px-8', className)}>
      <p className="label">{label}</p>
      <p className="mt-4 font-display text-price-l font-extrabold">{price}</p>
      <p className="mt-4 max-w-[24rem] text-body-m text-ink-soft">{body}</p>
    </div>
  );
}

export function PriceCompact({ price, meta, className }: { price: string; meta: string; className?: string }) {
  return (
    <p className={cn('flex items-baseline gap-2', className)}>
      <span className="font-mono text-record font-medium tabular-nums">{price}</span>
      <span className="label">{meta}</span>
    </p>
  );
}

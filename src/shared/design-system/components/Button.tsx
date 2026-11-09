import { motion, useReducedMotion } from 'motion/react';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { ArrowIcon } from './Icons';

/*
 * Button (07): Primary (tinta → ultravioleta no hover, pressionado escurece) · Secondary (contorno de 2 px) ·
 * Accent (ultravioleta, barra fixa) · Link (sublinhado com seta, área de 44 px). Cantos retos. Loading troca o
 * rótulo por "Processing…" e trava o clique.
 */
export type Variant = 'primary' | 'secondary' | 'accent' | 'inverse';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-none text-center font-sans text-button font-bold select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) disabled:pointer-events-none aria-disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  md: 'min-h-[3.25rem] px-6',
  sm: 'min-h-11 px-4 text-body-s',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-ink-inverse hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-disabled-ink',
  secondary:
    'border-2 border-line text-ink hover:border-accent hover:text-accent-text active:border-primary-pressed active:text-primary-pressed disabled:border-disabled disabled:text-disabled-ink',
  accent: 'on-deep bg-accent text-ink-inverse hover:bg-primary-pressed active:bg-primary-pressed',
  inverse: 'on-deep border-2 border-ink-inverse text-ink-inverse hover:border-accent hover:bg-accent',
};

/** Giro de carregamento (o "O" do 07); com "reduzir movimento" fica parado. */
export function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn(
        'inline-block size-4 shrink-0 rounded-pill border-2 border-current border-t-transparent',
        className,
      )}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
    />
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

/** Link de texto com seta (07): sublinhado no hover, área mínima de 44 px. */
export function ArrowLink({
  href,
  children,
  className,
  download,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean;
}) {
  return (
    <Link
      href={href}
      download={download}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2 text-body-m font-medium underline-offset-[5px] hover:text-accent-text hover:underline',
        className,
      )}
    >
      {children}
      <ArrowIcon className="transition-transform duration-(--motion-duration-fast) group-hover:translate-x-0.5" />
    </Link>
  );
}

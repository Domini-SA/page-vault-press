import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';
import { WarningIcon } from './Icons';

/*
 * Field (07): rótulo em Host Grotesk acima, caixa branca com fio de tinta, raio 2; foco com fio de 2 px em
 * ultravioleta. Erro diz o que fazer, com ícone + texto ligado por aria-describedby, nunca só cor.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-body-s font-medium">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-[3.25rem] w-full rounded-sm border bg-surface px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:text-ink-soft read-only:border-disabled read-only:bg-disabled focus-visible:border-2 focus-visible:border-accent focus-visible:outline-none',
          error ? 'border-2 border-error' : 'border-line',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-body-s text-error">
          <WarningIcon className="mt-px size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s text-ink-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

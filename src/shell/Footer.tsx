import { BRAND, footer, TAGLINE, versions } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Rodapé (07): tinta, com o histórico de versões em linguagem de leitor. */
export function Footer() {
  const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline';
  return (
    <footer className="on-deep bg-bg-deep text-ink-inverse">
      <div className={cn(container, 'pt-14 pb-8 md:pt-16')}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)_auto] lg:gap-16">
          <div>
            <p className="display text-logo">{BRAND}</p>
            <p className="mt-4 max-w-[22rem] text-body-m">{TAGLINE}</p>
          </div>
          <div>
            <h2 className="border-b border-line-inverse pb-1 label">{footer.historyTitle}</h2>
            <ol>
              {versions.map((v) => (
                <li key={v.v} className="flex gap-5 border-b border-line-inverse py-3 last:border-b-0">
                  <span className="font-mono text-record font-medium">{v.v}</span>
                  <span className="pt-0.5 text-body-s">{v.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-1 text-body-s">{footer.historyNote}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-2 lg:col-span-1">
            <ul className="flex flex-col">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line-inverse pt-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-body-s">{footer.copyright}</p>
            <p className="mt-1.5 label">{footer.payments}</p>
          </div>
          <ul className="flex gap-6 text-body-s">
            {footer.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

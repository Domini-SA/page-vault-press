import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { ctaLabel, nav } from '@/shared/content';
import { ButtonLink, CloseIcon, cn, container, MenuIcon } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

/*
 * Nav (07): logo à esquerda, quatro itens à direita, fio de 1 px embaixo. Mobile fechado: logo + "Menu" (44 px).
 * Mobile aberto: itens grandes em Piazzolla, cada um numa linha de ficha, e o CTA no fim. O foco vai para o
 * "Close" ao abrir e volta ao "Menu" ao fechar. O header não usa backdrop-filter: ele prenderia o painel fixo.
 */
export function Nav() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const link =
    'inline-flex min-h-11 items-center text-body-m underline-offset-[6px] hover:text-accent-text hover:underline';
  const current = (href: string) => (path === href ? 'page' : undefined);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-6')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-logo"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/checkout" className={cn(link, 'font-medium')}>
                {nav.buy}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-body-m md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(path)}
        >
          {nav.menu}
          <MenuIcon />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg px-5 pb-8 md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
          >
            <div className="flex min-h-16 items-center justify-between border-b border-line">
              <span className="display text-logo">{nav.brand}</span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-body-m"
              >
                {nav.close}
                <CloseIcon />
              </button>
            </div>
            <ul>
              {[...nav.links, nav.library].map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={current(l.href)}
                    className="flex min-h-16 items-center justify-between gap-4 display text-nav-big font-normal"
                  >
                    {l.label}
                    <span className="label">{l.meta}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/checkout" className="mt-8 w-full" onClick={close}>
              {ctaLabel}
            </ButtonLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
